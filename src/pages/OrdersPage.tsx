import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PackageCheck,
  FileSignature,
  CheckCircle2,
  Truck,
  IndianRupee,
  XCircle,
} from 'lucide-react';
import { useApp } from '../store/AppContext';
import { formatDate, formatINR } from '../lib/format';
import { BuybackOrder, OrderStatus } from '../types';
import { OrderStatusBadge, PaymentStatusBadge, PrototypeNotice } from '../components/Badges';
import { AgreementModal } from '../components/AgreementModal';
import { EmptyState } from '../components/EmptyState';

const STATUS_FILTERS: Array<'All' | OrderStatus> = [
  'All',
  'Pending',
  'Accepted',
  'Confirmed',
  'Ready for Pickup',
  'Delivered',
  'Payment Completed',
  'Cancelled',
];

export function OrdersPage() {
  const { state, currentUser, updateOrderStatus, updatePaymentStatus } = useApp();
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [selectedOrder, setSelectedOrder] = useState<BuybackOrder | null>(null);

  const visibleOrders = useMemo(() => {
    const base = !currentUser
      ? state.orders
      : currentUser.role === 'admin'
      ? state.orders
      : currentUser.role === 'farmer'
      ? state.orders.filter((o) => o.farmerId === currentUser.id)
      : state.orders.filter((o) => o.buyerId === currentUser.id);
    if (statusFilter === 'All') return base;
    return base.filter((o) => o.status === statusFilter);
  }, [state.orders, currentUser, statusFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
            Interactive Order Management
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
            Orders &amp; Fulfillment Tracking
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            {currentUser
              ? `Viewing orders for ${currentUser.name} (${currentUser.role}).`
              : 'Showing all sample demonstration orders. Sign in to perform role actions.'}
          </p>
        </div>
        {!currentUser && (
          <Link to="/auth" className="btn-primary">
            Sign In for Role Actions
          </Link>
        )}
      </div>

      <PrototypeNotice text="All order status updates and payments are simulated for the SIP prototype demonstration and sync immediately across Farmer, Buyer and Admin dashboards." />

      {/* Status Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
              statusFilter === st
                ? 'bg-brand-deep text-white border-brand-deep'
                : 'bg-white text-gray-600 border-brand-border hover:border-brand-deep/40'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {visibleOrders.length === 0 ? (
        <EmptyState
          icon={PackageCheck}
          title="No orders match this filter"
          description="Try selecting All statuses, browsing the Marketplace, or submitting a new buyback purchase request."
          action={
            <Link to="/marketplace" className="btn-primary">
              Explore Marketplace
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {visibleOrders.map((order) => {
            const isFarmer = currentUser?.role === 'farmer' && currentUser.id === order.farmerId;
            const isBuyer = currentUser?.role === 'buyer' && currentUser.id === order.buyerId;
            const isAdmin = currentUser?.role === 'admin';

            return (
              <div key={order.id} className="card p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-brand-deep bg-brand-cream px-2 py-0.5 rounded-md border border-brand-border">
                        {order.id}
                      </span>
                      <OrderStatusBadge status={order.status} />
                      <PaymentStatusBadge status={order.paymentStatus} />
                      <span className="badge bg-gray-100 text-gray-700">{order.agreementType}</span>
                    </div>
                    <h2 className="text-lg font-bold text-brand-ink">{order.productTitle}</h2>
                    <p className="text-xs text-gray-500">
                      Agreement <strong className="font-mono">{order.agreementId}</strong> • Ordered{' '}
                      {formatDate(order.orderDate)} • Delivery by{' '}
                      <strong>{formatDate(order.deliveryDate)}</strong>
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs text-gray-500">Total Value</p>
                    <p className="text-xl font-extrabold text-brand-deep">
                      {formatINR(order.totalValue)}
                    </p>
                    <p className="text-xs text-gray-600">
                      {order.quantity} {order.unit} × {formatINR(order.agreedPricePerUnit)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl bg-brand-cream/70 p-3.5 border border-brand-border text-xs">
                  <div>
                    <p className="text-gray-500 font-semibold uppercase text-[10px]">Farmer</p>
                    <p className="font-bold text-brand-ink mt-0.5">{order.farmerName}</p>
                    <p className="text-gray-600">{order.farmerLocation}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 font-semibold uppercase text-[10px]">Buyer</p>
                    <p className="font-bold text-brand-ink mt-0.5">{order.buyerCompany}</p>
                    <p className="text-gray-600">{order.buyerLocation}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 font-semibold uppercase text-[10px]">Delivery Hub</p>
                    <p className="font-bold text-brand-ink mt-0.5">{order.deliveryAddress}</p>
                    {order.status !== 'Pending' && order.status !== 'Cancelled' && (
                      <p className="text-brand-deep font-medium mt-0.5">
                        Contact: {isFarmer ? order.buyerPhone : order.farmerPhone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Role-aware Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="btn-secondary !py-2 !px-3.5 !text-xs"
                  >
                    <FileSignature className="h-3.5 w-3.5 text-brand-deep" />
                    View Digital Agreement
                  </button>

                  <div className="flex flex-wrap gap-2">
                    {/* Farmer Actions */}
                    {(isFarmer || isAdmin) && order.status === 'Pending' && (
                      <>
                        <button
                          onClick={() =>
                            updateOrderStatus(
                              order.id,
                              'Accepted',
                              `Farmer accepted ${order.quantity} ${order.unit} at ${formatINR(order.agreedPricePerUnit)}/${order.unit}.`
                            )
                          }
                          className="btn-primary !py-2 !px-3.5 !text-xs"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Accept &amp; Confirm Agreement
                        </button>
                        <button
                          onClick={() =>
                            updateOrderStatus(order.id, 'Cancelled', 'Purchase request declined by farmer.')
                          }
                          className="btn-danger !py-2 !px-3.5 !text-xs"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Reject
                        </button>
                      </>
                    )}

                    {(isFarmer || isAdmin) &&
                      (order.status === 'Accepted' || order.status === 'Confirmed') && (
                        <button
                          onClick={() =>
                            updateOrderStatus(
                              order.id,
                              'Ready for Pickup',
                              `Produce freshly packed and ready at ${order.farmerLocation}.`
                            )
                          }
                          className="btn-primary !py-2 !px-3.5 !text-xs"
                        >
                          <Truck className="h-3.5 w-3.5" />
                          Mark Ready for Pickup
                        </button>
                      )}

                    {/* Buyer Actions */}
                    {(isBuyer || isAdmin) && order.status === 'Ready for Pickup' && (
                      <button
                        onClick={() =>
                          updateOrderStatus(
                            order.id,
                            'Delivered',
                            'Buyer confirmed collection & quality check at delivery hub.'
                          )
                        }
                        className="btn-leaf !py-2 !px-3.5 !text-xs"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Confirm Delivery
                      </button>
                    )}

                    {(isBuyer || isAdmin) &&
                      order.status === 'Delivered' &&
                      order.paymentStatus !== 'Paid (Demo)' && (
                        <button
                          onClick={() =>
                            updatePaymentStatus(
                              order.id,
                              'Paid (Demo)',
                              'Simulated payment completed via BloomMarket Demo Workflow.'
                            )
                          }
                          className="btn-primary !py-2 !px-3.5 !text-xs"
                        >
                          <IndianRupee className="h-3.5 w-3.5" />
                          Complete Payment (Demo)
                        </button>
                      )}

                    {isBuyer && order.status === 'Pending' && (
                      <button
                        onClick={() =>
                          updateOrderStatus(order.id, 'Cancelled', 'Cancelled by buyer before acceptance.')
                        }
                        className="btn-danger !py-2 !px-3.5 !text-xs"
                      >
                        Cancel Request
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedOrder && (
        <AgreementModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  );
}
