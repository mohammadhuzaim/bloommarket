import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { BuyerDashboard } from './pages/BuyerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { MarketplacePage } from './pages/MarketplacePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ListingFormPage } from './pages/ListingFormPage';
import { MarketPricesPage } from './pages/MarketPricesPage';
import { BuybackPage } from './pages/BuybackPage';
import { OrdersPage } from './pages/OrdersPage';
import { DemandInsightsPage } from './pages/DemandInsightsPage';
import { AggregationPage } from './pages/AggregationPage';
import { ProfilePage } from './pages/ProfilePage';
import { AboutContactPage } from './pages/AboutContactPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/farmer" element={<FarmerDashboard />} />
        <Route path="/buyer" element={<BuyerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/marketplace/:id" element={<ProductDetailsPage />} />
        <Route path="/listings/new" element={<ListingFormPage />} />
        <Route path="/listings/:id/edit" element={<ListingFormPage />} />
        <Route path="/prices" element={<MarketPricesPage />} />
        <Route path="/buyback" element={<BuybackPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/demand" element={<DemandInsightsPage />} />
        <Route path="/aggregation" element={<AggregationPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/about" element={<AboutContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
