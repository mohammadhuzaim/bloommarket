import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  AgreementType,
  AppState,
  AvailabilityStatus,
  BuybackOrder,
  BuybackRequirement,
  CollectivePool,
  ContactInquiry,
  CropCategory,
  DemandAlert,
  OrderStatus,
  PaymentStatus,
  ProductListing,
  QualityGrade,
  User,
  UserRole,
} from '../types';
import { createSeedState, SEED_VERSION } from './seedData';
import { CROP_IMAGES, uid } from '../lib/format';

const STORAGE_KEY = 'bloommarket_state_v1';

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedState();
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || parsed.version !== SEED_VERSION || !Array.isArray(parsed.users)) {
      return createSeedState();
    }
    return parsed;
  } catch {
    return createSeedState();
  }
}

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'error';
}

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: Extract<UserRole, 'farmer' | 'buyer'>;
  phone: string;
  location: string;
  farmName?: string;
  companyName?: string;
  buyerType?: User['buyerType'];
}

interface ListingInput {
  crop: CropCategory;
  title: string;
  description: string;
  quantityKg: number;
  unit: ProductListing['unit'];
  qualityGrade: QualityGrade;
  harvestDate: string;
  expectedPricePerUnit: number;
  shelfLifeHours: number;
  location: string;
  giTagged: boolean;
  organic: boolean;
  imageUrl?: string;
  availability?: AvailabilityStatus;
}

interface RequirementInput {
  crop: CropCategory;
  title: string;
  quantityNeededKg: number;
  unit: BuybackRequirement['unit'];
  agreementType: AgreementType;
  proposedPricePerUnit: number;
  deliveryDate: string;
  deliveryLocation: string;
  qualityRequirements: string;
}

interface PlaceOrderInput {
  listingId: string;
  quantity: number;
  agreementType: AgreementType;
  proposedPricePerUnit: number;
  deliveryDate: string;
  deliveryAddress: string;
  qualityRequirements: string;
  notes?: string;
}

interface AppContextValue {
  state: AppState;
  currentUser: User | null;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  notify: (text: string, type?: ToastMessage['type']) => void;
  // Auth
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: User };
  loginAsDemo: (userId: string) => User | null;
  register: (input: RegisterInput) => { ok: boolean; error?: string; user?: User };
  logout: () => void;
  updateProfile: (patch: Partial<User>) => void;
  // Listings
  addListing: (input: ListingInput) => ProductListing | null;
  updateListing: (id: string, patch: Partial<ProductListing>) => void;
  deleteListing: (id: string) => void;
  // Requirements & Buyback
  addRequirement: (input: RequirementInput) => BuybackRequirement | null;
  acceptRequirement: (requirementId: string, quantity: number, notes?: string) => BuybackOrder | null;
  // Orders
  placePurchaseRequest: (input: PlaceOrderInput) => BuybackOrder | null;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;
  updatePaymentStatus: (orderId: string, paymentStatus: PaymentStatus, note?: string) => void;
  // Aggregation
  contributeToPool: (poolId: string, quantityKg: number) => { ok: boolean; error?: string };
  createPool: (input: {
    title: string;
    crop: CropCategory;
    targetQuantityKg: number;
    agreedPricePerKg: number;
    qualityGrade: QualityGrade;
    collectionHub: string;
    deliveryDate: string;
  }) => CollectivePool | null;
  // Admin
  toggleUserVerified: (userId: string) => void;
  toggleUserActive: (userId: string) => void;
  approveListing: (listingId: string, approved: boolean, note?: string) => void;
  updateMarketPrice: (priceId: string, newPrice: number, verified: boolean) => void;
  addDemandAlert: (input: Omit<DemandAlert, 'id' | 'publishedBy' | 'publishedAt'>) => void;
  deleteDemandAlert: (id: string) => void;
  // Contact
  submitInquiry: (input: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;
  markNotificationsRead: () => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((text: string, type: ToastMessage['type'] = 'success') => {
    const id = uid('TST');
    setToasts((prev) => [...prev.slice(-3), { id, text, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const currentUser = state.users.find((u) => u.id === state.currentUserId) ?? null;

  const getMarketPriceForCrop = (s: AppState, crop: CropCategory): number => {
    return s.marketPrices.find((p) => p.crop === crop)?.currentPrice ?? 0;
  };

  const login = useCallback(
    (email: string, password: string) => {
      const normalized = email.trim().toLowerCase();
      const user = state.users.find(
        (u) => u.email.toLowerCase() === normalized && u.password === password
      );
      if (!user) return { ok: false, error: 'Invalid email or password. Try a demo account below.' };
      if (!user.active) return { ok: false, error: 'This account is currently deactivated by the association.' };
      setState((prev) => ({ ...prev, currentUserId: user.id }));
      notify(`Welcome back, ${user.name}!`);
      return { ok: true, user };
    },
    [state.users, notify]
  );

  const loginAsDemo = useCallback(
    (userId: string) => {
      const user = state.users.find((u) => u.id === userId);
      if (!user) return null;
      setState((prev) => ({ ...prev, currentUserId: user.id }));
      notify(`Signed in as ${user.role === 'buyer' && user.companyName ? user.companyName : user.name} (Demo)`);
      return user;
    },
    [state.users, notify]
  );

  const register = useCallback(
    (input: RegisterInput) => {
      const email = input.email.trim().toLowerCase();
      if (state.users.some((u) => u.email.toLowerCase() === email)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      const newUser: User = {
        id: uid(input.role === 'farmer' ? 'FRM' : 'BYR'),
        name: input.name.trim(),
        email,
        password: input.password,
        role: input.role,
        phone: input.phone.trim(),
        location: input.location.trim(),
        verified: false,
        active: true,
        joinedDate: new Date().toISOString().split('T')[0],
        isDemo: true,
        ...(input.role === 'farmer'
          ? {
              farmName: input.farmName?.trim() || `${input.name.trim()}'s Farm`,
              farmSizeAcres: 1.5,
              experienceYears: 3,
              cropsGrown: ['Udupi Mallige'],
              giRegistered: false,
              organicCertified: false,
              bio: 'Newly registered flower grower on BloomMarket.',
            }
          : {
              companyName: input.companyName?.trim() || input.name.trim(),
              buyerType: input.buyerType || 'Wholesaler',
            }),
      };
      setState((prev) => ({
        ...prev,
        users: [...prev.users, newUser],
        currentUserId: newUser.id,
      }));
      notify(`Account created for ${newUser.name}!`);
      return { ok: true, user: newUser };
    },
    [state.users, notify]
  );

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, currentUserId: null }));
    notify('Signed out successfully.', 'info');
  }, [notify]);

  const updateProfile = useCallback(
    (patch: Partial<User>) => {
      if (!currentUser) return;
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u)),
      }));
      notify('Profile updated successfully.');
    },
    [currentUser, notify]
  );

  const addListing = useCallback(
    (input: ListingInput) => {
      if (!currentUser) return null;
      const newListing: ProductListing = {
        id: uid('LST'),
        farmerId: currentUser.id,
        farmerName: currentUser.name,
        farmName: currentUser.farmName,
        location: input.location || currentUser.location,
        crop: input.crop,
        title: input.title.trim(),
        description: input.description.trim(),
        quantityKg: input.quantityKg,
        unit: input.unit,
        qualityGrade: input.qualityGrade,
        harvestDate: input.harvestDate,
        expectedPricePerUnit: input.expectedPricePerUnit,
        shelfLifeHours: input.shelfLifeHours,
        availability: input.availability ?? 'Available',
        giTagged: input.giTagged,
        organic: input.organic,
        imageUrl: input.imageUrl?.trim() || CROP_IMAGES[input.crop],
        createdAt: new Date().toISOString(),
        approvedByAdmin: true, // Auto-published in demo mode so live demo workflow runs smoothly
      };
      setState((prev) => ({
        ...prev,
        listings: [newListing, ...prev.listings],
      }));
      notify(`Listed "${newListing.title}" on Marketplace!`);
      return newListing;
    },
    [currentUser, notify]
  );

  const updateListing = useCallback(
    (id: string, patch: Partial<ProductListing>) => {
      setState((prev) => ({
        ...prev,
        listings: prev.listings.map((l) => (l.id === id ? { ...l, ...patch } : l)),
      }));
      notify('Listing updated.');
    },
    [notify]
  );

  const deleteListing = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        listings: prev.listings.filter((l) => l.id !== id),
      }));
      notify('Listing removed.', 'info');
    },
    [notify]
  );

  const addRequirement = useCallback(
    (input: RequirementInput) => {
      if (!currentUser) return null;
      const req: BuybackRequirement = {
        id: uid('REQ'),
        buyerId: currentUser.id,
        buyerName: currentUser.name,
        buyerCompany: currentUser.companyName || currentUser.name,
        crop: input.crop,
        title: input.title.trim(),
        quantityNeededKg: input.quantityNeededKg,
        quantityCommittedKg: 0,
        unit: input.unit,
        agreementType: input.agreementType,
        proposedPricePerUnit: input.proposedPricePerUnit,
        deliveryDate: input.deliveryDate,
        deliveryLocation: input.deliveryLocation.trim(),
        qualityRequirements: input.qualityRequirements.trim(),
        status: 'Open',
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, requirements: [req, ...prev.requirements] }));
      notify('Buyback requirement published!');
      return req;
    },
    [currentUser, notify]
  );

  const acceptRequirement = useCallback(
    (requirementId: string, quantity: number, notes?: string) => {
      if (!currentUser || currentUser.role !== 'farmer') return null;
      const req = state.requirements.find((r) => r.id === requirementId);
      if (!req) return null;
      const buyer = state.users.find((u) => u.id === req.buyerId);
      const remaining = Math.max(0, req.quantityNeededKg - req.quantityCommittedKg);
      const qty = Math.min(quantity, remaining);
      if (qty <= 0) return null;

      const now = new Date().toISOString();
      const orderId = uid('ORD');
      const agreementId = `AGR-2026-${orderId.slice(-4)}`;
      const marketPrice = getMarketPriceForCrop(state, req.crop);
      const newOrder: BuybackOrder = {
        id: orderId,
        agreementId,
        sourceType: 'buyback_requirement',
        requirementId: req.id,
        crop: req.crop,
        productTitle: req.title,
        farmerId: currentUser.id,
        farmerName: currentUser.name,
        farmerLocation: currentUser.location,
        farmerPhone: currentUser.phone,
        buyerId: req.buyerId,
        buyerName: req.buyerName,
        buyerCompany: req.buyerCompany,
        buyerLocation: buyer?.location || req.deliveryLocation,
        buyerPhone: buyer?.phone || 'Available on confirmation',
        quantity: qty,
        unit: req.unit,
        agreementType: req.agreementType,
        agreedPricePerUnit: req.proposedPricePerUnit,
        marketPriceAtAgreement: marketPrice,
        totalValue: qty * req.proposedPricePerUnit,
        qualityRequirements: req.qualityRequirements,
        deliveryDate: req.deliveryDate,
        deliveryAddress: req.deliveryLocation,
        orderDate: now,
        status: 'Confirmed',
        paymentStatus: 'Escrow Initiated (Demo)',
        notes,
        timeline: [
          {
            status: 'Pending',
            timestamp: req.createdAt,
            actor: req.buyerCompany,
            note: `Requirement published: ${req.quantityNeededKg} ${req.unit} @ ₹${req.proposedPricePerUnit}/${req.unit}.`,
          },
          {
            status: 'Accepted',
            timestamp: now,
            actor: currentUser.name,
            note: `Farmer accepted ${qty} ${req.unit} at ${req.agreementType} ₹${req.proposedPricePerUnit}/${req.unit}.`,
          },
          {
            status: 'Confirmed',
            timestamp: now,
            actor: 'BloomMarket System (Demo)',
            note: `Digital agreement summary ${agreementId} issued to both parties.`,
          },
        ],
      };

      const newCommitted = req.quantityCommittedKg + qty;
      const newReqStatus: BuybackRequirement['status'] =
        newCommitted >= req.quantityNeededKg ? 'Fulfilled' : 'Partially Filled';

      setState((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders],
        requirements: prev.requirements.map((r) =>
          r.id === req.id ? { ...r, quantityCommittedKg: newCommitted, status: newReqStatus } : r
        ),
        notifications: [
          {
            id: uid('NTF'),
            userId: req.buyerId,
            message: `${currentUser.name} accepted ${qty} ${req.unit} for "${req.title}". Agreement ${agreementId} confirmed.`,
            link: '/buyback',
            read: false,
            createdAt: now,
          },
          ...prev.notifications,
        ],
      }));
      notify(`Agreement ${agreementId} confirmed!`);
      return newOrder;
    },
    [currentUser, state, notify]
  );

  const placePurchaseRequest = useCallback(
    (input: PlaceOrderInput) => {
      if (!currentUser) return null;
      const listing = state.listings.find((l) => l.id === input.listingId);
      if (!listing) return null;
      const farmer = state.users.find((u) => u.id === listing.farmerId);
      const now = new Date().toISOString();
      const orderId = uid('ORD');
      const agreementId = `AGR-2026-${orderId.slice(-4)}`;
      const marketPrice = getMarketPriceForCrop(state, listing.crop);

      const newOrder: BuybackOrder = {
        id: orderId,
        agreementId,
        sourceType: 'listing_request',
        listingId: listing.id,
        crop: listing.crop,
        productTitle: listing.title,
        farmerId: listing.farmerId,
        farmerName: listing.farmerName,
        farmerLocation: listing.location,
        farmerPhone: farmer?.phone || '+91 98450 00000 (Sample)',
        buyerId: currentUser.id,
        buyerName: currentUser.name,
        buyerCompany: currentUser.companyName || currentUser.name,
        buyerLocation: currentUser.location,
        buyerPhone: currentUser.phone,
        quantity: input.quantity,
        unit: listing.unit,
        agreementType: input.agreementType,
        agreedPricePerUnit: input.proposedPricePerUnit,
        marketPriceAtAgreement: marketPrice,
        totalValue: input.quantity * input.proposedPricePerUnit,
        qualityRequirements: input.qualityRequirements,
        deliveryDate: input.deliveryDate,
        deliveryAddress: input.deliveryAddress,
        orderDate: now,
        status: 'Pending',
        paymentStatus: 'Unpaid',
        notes: input.notes,
        timeline: [
          {
            status: 'Pending',
            timestamp: now,
            actor: currentUser.companyName || currentUser.name,
            note: `Purchase request submitted for ${input.quantity} ${listing.unit} at ₹${input.proposedPricePerUnit}/${listing.unit} (${input.agreementType}).`,
          },
        ],
      };

      setState((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders],
        notifications: [
          {
            id: uid('NTF'),
            userId: listing.farmerId,
            message: `New purchase request from ${newOrder.buyerCompany}: ${input.quantity} ${listing.unit} of ${listing.crop} @ ₹${input.proposedPricePerUnit}/${listing.unit}.`,
            link: '/orders',
            read: false,
            createdAt: now,
          },
          ...prev.notifications,
        ],
      }));
      notify(`Purchase request ${orderId} sent to ${listing.farmerName}!`);
      return newOrder;
    },
    [currentUser, state, notify]
  );

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus, note?: string) => {
      const actor = currentUser
        ? currentUser.role === 'buyer' && currentUser.companyName
          ? currentUser.companyName
          : currentUser.name
        : 'System';
      const now = new Date().toISOString();

      setState((prev) => {
        const order = prev.orders.find((o) => o.id === orderId);
        if (!order) return prev;

        const extraEvents: BuybackOrder['timeline'] = [
          {
            status,
            timestamp: now,
            actor,
            note: note || `Order status updated to ${status}.`,
          },
        ];

        // When farmer accepts a pending request, automatically generate confirmed agreement step
        let finalStatus = status;
        let nextPaymentStatus = order.paymentStatus;
        if (status === 'Accepted' && order.status === 'Pending') {
          finalStatus = 'Confirmed';
          nextPaymentStatus = 'Escrow Initiated (Demo)';
          extraEvents.push({
            status: 'Confirmed',
            timestamp: now,
            actor: 'BloomMarket System (Demo)',
            note: `Digital buyback agreement ${order.agreementId} generated & confirmed for both parties.`,
          });
        }
        if (status === 'Payment Completed') {
          nextPaymentStatus = 'Paid (Demo)';
        }
        if (status === 'Cancelled') {
          nextPaymentStatus = order.paymentStatus === 'Escrow Initiated (Demo)' ? 'Refunded (Demo)' : 'Unpaid';
        }

        const recipientId = currentUser?.id === order.farmerId ? order.buyerId : order.farmerId;

        return {
          ...prev,
          orders: prev.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  status: finalStatus,
                  paymentStatus: nextPaymentStatus,
                  timeline: [...o.timeline, ...extraEvents],
                }
              : o
          ),
          listings:
            finalStatus === 'Confirmed' && order.listingId
              ? prev.listings.map((l) => {
                  if (l.id !== order.listingId) return l;
                  const remaining = Math.max(0, l.quantityKg - order.quantity);
                  return {
                    ...l,
                    quantityKg: remaining,
                    availability: remaining === 0 ? 'Sold Out' : remaining <= 10 ? 'Low Stock' : l.availability,
                  };
                })
              : prev.listings,
          notifications: [
            {
              id: uid('NTF'),
              userId: recipientId,
              message: `Order ${order.id} (${order.crop}) updated to "${finalStatus}".`,
              link: '/orders',
              read: false,
              createdAt: now,
            },
            ...prev.notifications,
          ],
        };
      });

      if (status === 'Accepted') {
        notify('Request accepted! Digital Buyback Agreement confirmed.');
      } else {
        notify(`Order updated to ${status}.`);
      }
    },
    [currentUser, notify]
  );

  const updatePaymentStatus = useCallback(
    (orderId: string, paymentStatus: PaymentStatus, note?: string) => {
      const actor = currentUser
        ? currentUser.role === 'buyer' && currentUser.companyName
          ? currentUser.companyName
          : currentUser.name
        : 'System';
      const now = new Date().toISOString();

      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => {
          if (o.id !== orderId) return o;
          const becomeCompleted = paymentStatus === 'Paid (Demo)';
          return {
            ...o,
            paymentStatus,
            status: becomeCompleted ? 'Payment Completed' : o.status,
            timeline: [
              ...o.timeline,
              {
                status: becomeCompleted ? 'Payment Completed' : o.status,
                timestamp: now,
                actor,
                note: note || `Payment status updated to ${paymentStatus}.`,
              },
            ],
          };
        }),
      }));
      notify(`Payment status updated to ${paymentStatus}.`);
    },
    [currentUser, notify]
  );

  const contributeToPool = useCallback(
    (poolId: string, quantityKg: number) => {
      if (!currentUser) return { ok: false, error: 'Please sign in as a farmer first.' };
      const pool = state.collectivePools.find((p) => p.id === poolId);
      if (!pool) return { ok: false, error: 'Pool not found.' };
      const collected = pool.contributions.reduce((sum, c) => sum + c.quantityKg, 0);
      const remaining = Math.max(0, pool.targetQuantityKg - collected);
      if (quantityKg <= 0) return { ok: false, error: 'Quantity must be greater than 0.' };
      if (quantityKg > remaining) return { ok: false, error: `Only ${remaining} kg remaining in this pool.` };

      const newContribution = {
        id: uid('CNT'),
        farmerId: currentUser.id,
        farmerName: currentUser.name,
        village: currentUser.location,
        quantityKg,
        pledgedAt: new Date().toISOString(),
        status: 'Pledged' as const,
      };
      const newCollected = collected + quantityKg;
      setState((prev) => ({
        ...prev,
        collectivePools: prev.collectivePools.map((p) =>
          p.id === poolId
            ? {
                ...p,
                contributions: [...p.contributions, newContribution],
                status: newCollected >= p.targetQuantityKg ? 'Completed' : 'Open',
              }
            : p
        ),
      }));
      notify(`Contributed ${quantityKg} kg to "${pool.title}"!`);
      return { ok: true };
    },
    [currentUser, state.collectivePools, notify]
  );

  const createPool: AppContextValue['createPool'] = useCallback(
    (input) => {
      if (!currentUser) return null;
      const pool: CollectivePool = {
        id: uid('POOL'),
        ...input,
        buyerId: currentUser.id,
        buyerName: currentUser.name,
        buyerCompany: currentUser.companyName || currentUser.name,
        status: 'Open',
        contributions: [],
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        collectivePools: [pool, ...prev.collectivePools],
      }));
      notify(`Created collective bulk pool "${pool.title}".`);
      return pool;
    },
    [currentUser, notify]
  );

  const toggleUserVerified = useCallback(
    (userId: string) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, verified: !u.verified } : u)),
      }));
      notify('User verification status updated.');
    },
    [notify]
  );

  const toggleUserActive = useCallback(
    (userId: string) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, active: !u.active } : u)),
      }));
      notify('User account status updated.');
    },
    [notify]
  );

  const approveListing = useCallback(
    (listingId: string, approved: boolean, note?: string) => {
      setState((prev) => ({
        ...prev,
        listings: prev.listings.map((l) =>
          l.id === listingId
            ? {
                ...l,
                approvedByAdmin: approved,
                availability: approved ? (l.quantityKg > 0 ? 'Available' : 'Sold Out') : 'Rejected',
                adminNote: note,
              }
            : l
        ),
      }));
      notify(approved ? 'Listing approved.' : 'Listing rejected.', approved ? 'success' : 'info');
    },
    [notify]
  );

  const updateMarketPrice = useCallback(
    (priceId: string, newPrice: number, verified: boolean) => {
      const todayLabel = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
      setState((prev) => ({
        ...prev,
        marketPrices: prev.marketPrices.map((p) => {
          if (p.id !== priceId) return p;
          const nextHistory = [...p.history.slice(0, -1), { date: todayLabel, price: newPrice }];
          return {
            ...p,
            previousPrice: p.currentPrice,
            currentPrice: newPrice,
            verifiedByAdmin: verified,
            verifiedBy: verified ? currentUser?.name || 'Udupi Mallige Growers Association' : undefined,
            lastUpdated: new Date().toISOString(),
            history: nextHistory,
          };
        }),
      }));
      notify('Market price updated!');
    },
    [currentUser, notify]
  );

  const addDemandAlert: AppContextValue['addDemandAlert'] = useCallback(
    (input) => {
      const alert: DemandAlert = {
        ...input,
        id: uid('DMD'),
        publishedBy: currentUser?.name || 'Udupi Mallige Growers Association',
        publishedAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, demandAlerts: [alert, ...prev.demandAlerts] }));
      notify('Market demand alert published.');
    },
    [currentUser, notify]
  );

  const deleteDemandAlert = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        demandAlerts: prev.demandAlerts.filter((d) => d.id !== id),
      }));
      notify('Demand alert removed.', 'info');
    },
    [notify]
  );

  const submitInquiry: AppContextValue['submitInquiry'] = useCallback(
    (input) => {
      const inq: ContactInquiry = {
        ...input,
        id: uid('INQ'),
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, inquiries: [inq, ...prev.inquiries] }));
      notify('Thank you! Your inquiry has been logged in Demo Mode.');
    },
    [notify]
  );

  const markNotificationsRead = useCallback(() => {
    if (!currentUser) return;
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.userId === currentUser.id ? { ...n, read: true } : n
      ),
    }));
  }, [currentUser]);

  const resetDemoData = useCallback(() => {
    const fresh = createSeedState();
    setState(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    notify('Demo data reset to fresh Udupi sample dataset.', 'info');
  }, [notify]);

  return (
    <AppContext.Provider
      value={{
        state,
        currentUser,
        toasts,
        dismissToast,
        notify,
        login,
        loginAsDemo,
        register,
        logout,
        updateProfile,
        addListing,
        updateListing,
        deleteListing,
        addRequirement,
        acceptRequirement,
        placePurchaseRequest,
        updateOrderStatus,
        updatePaymentStatus,
        contributeToPool,
        createPool,
        toggleUserVerified,
        toggleUserActive,
        approveListing,
        updateMarketPrice,
        addDemandAlert,
        deleteDemandAlert,
        submitInquiry,
        markNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
