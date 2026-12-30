export type UserRole = 'farmer' | 'buyer' | 'admin';

export type CropCategory =
  | 'Udupi Mallige'
  | 'Other Jasmine Varieties'
  | 'Rose'
  | 'Marigold'
  | 'Orchids'
  | 'Medicinal & Aromatic Plants';

export type QualityGrade = 'Export Grade' | 'Grade A' | 'Grade B';

export type AvailabilityStatus = 'Available' | 'Low Stock' | 'Sold Out' | 'Pending Review' | 'Rejected';

export type AgreementType = 'Fixed-Price' | 'Minimum-Price';

export type OrderStatus =
  | 'Pending'
  | 'Accepted'
  | 'Confirmed'
  | 'Ready for Pickup'
  | 'Delivered'
  | 'Payment Completed'
  | 'Cancelled';

export type PaymentStatus = 'Unpaid' | 'Escrow Initiated (Demo)' | 'Paid (Demo)' | 'Refunded (Demo)';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone: string;
  location: string;
  verified: boolean;
  active: boolean;
  joinedDate: string;
  isDemo: boolean;
  // Farmer fields
  farmName?: string;
  farmSizeAcres?: number;
  experienceYears?: number;
  cropsGrown?: CropCategory[];
  giRegistered?: boolean;
  organicCertified?: boolean;
  bio?: string;
  payoutPlaceholder?: string;
  // Buyer fields
  companyName?: string;
  buyerType?: 'Wholesaler' | 'Exporter' | 'Retail Chain' | 'Temple / Event Supplier';
  gstPlaceholder?: string;
}

export interface ProductListing {
  id: string;
  farmerId: string;
  farmerName: string;
  farmName?: string;
  location: string;
  crop: CropCategory;
  title: string;
  description: string;
  quantityKg: number;
  unit: 'kg' | 'atte' | 'bunches' | 'stems';
  qualityGrade: QualityGrade;
  harvestDate: string;
  expectedPricePerUnit: number;
  shelfLifeHours: number;
  availability: AvailabilityStatus;
  giTagged: boolean;
  organic: boolean;
  imageUrl: string;
  createdAt: string;
  approvedByAdmin: boolean;
  adminNote?: string;
}

export interface BuybackRequirement {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  crop: CropCategory;
  title: string;
  quantityNeededKg: number;
  quantityCommittedKg: number;
  unit: 'kg' | 'atte' | 'bunches' | 'stems';
  agreementType: AgreementType;
  proposedPricePerUnit: number;
  deliveryDate: string;
  deliveryLocation: string;
  qualityRequirements: string;
  status: 'Open' | 'Partially Filled' | 'Fulfilled' | 'Closed';
  createdAt: string;
}

export interface OrderTimelineEvent {
  status: OrderStatus;
  timestamp: string;
  actor: string;
  note: string;
}

export interface BuybackOrder {
  id: string;
  agreementId: string;
  sourceType: 'listing_request' | 'buyback_requirement';
  listingId?: string;
  requirementId?: string;
  crop: CropCategory;
  productTitle: string;
  farmerId: string;
  farmerName: string;
  farmerLocation: string;
  farmerPhone: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  buyerLocation: string;
  buyerPhone: string;
  quantity: number;
  unit: 'kg' | 'atte' | 'bunches' | 'stems';
  agreementType: AgreementType;
  agreedPricePerUnit: number;
  marketPriceAtAgreement: number;
  totalValue: number;
  qualityRequirements: string;
  deliveryDate: string;
  deliveryAddress: string;
  orderDate: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  notes?: string;
  timeline: OrderTimelineEvent[];
}

export interface PricePoint {
  date: string;
  price: number;
}

export interface MarketPrice {
  id: string;
  crop: CropCategory;
  unit: 'kg' | 'atte' | 'bunches' | 'stems';
  currentPrice: number;
  previousPrice: number;
  marketLocation: string;
  lastUpdated: string;
  verifiedByAdmin: boolean;
  verifiedBy?: string;
  demandLevel: 'Very High' | 'High' | 'Moderate' | 'Steady';
  history: PricePoint[];
}

export interface AggregationContribution {
  id: string;
  farmerId: string;
  farmerName: string;
  village: string;
  quantityKg: number;
  pledgedAt: string;
  status: 'Pledged' | 'Confirmed' | 'Delivered';
}

export interface CollectivePool {
  id: string;
  title: string;
  buyerId: string;
  buyerName: string;
  buyerCompany: string;
  crop: CropCategory;
  targetQuantityKg: number;
  agreedPricePerKg: number;
  qualityGrade: QualityGrade;
  collectionHub: string;
  deliveryDate: string;
  status: 'Open' | 'Completed' | 'Dispatched';
  contributions: AggregationContribution[];
  createdAt: string;
}

export interface DemandAlert {
  id: string;
  title: string;
  crop: CropCategory;
  event: string;
  period: string;
  expectedSpikePct: number;
  priority: 'Critical' | 'High' | 'Medium';
  recommendation: string;
  publishedBy: string;
  publishedAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  role: string;
  message: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface AppState {
  version: number;
  currentUserId: string | null;
  users: User[];
  listings: ProductListing[];
  requirements: BuybackRequirement[];
  orders: BuybackOrder[];
  marketPrices: MarketPrice[];
  collectivePools: CollectivePool[];
  demandAlerts: DemandAlert[];
  inquiries: ContactInquiry[];
  notifications: NotificationItem[];
}
