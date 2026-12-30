# BLOOMMARKET — Smart Floriculture Marketplace

> *"From Our Farms to Your Markets."*

A responsive Agri-Tech MVP connecting traditional **Udupi Mallige (GI-tagged jasmine)** growers across **Shankarapura, Shirva, Innanje, and Katapady** directly with domestic wholesalers, exporters, and farmer associations.

---

## Features Implemented (All 15 Pages)

1. **Landing Page** (`/`) — Brand hero, live indicative market price ticker, featured produce, cooperative aggregation spotlight, key metrics, and platform benefits.
2. **Login & Registration** (`/auth`) — Working email/password login, role-based registration, and **one-click demo accounts**.
3. **Farmer Dashboard** (`/farmer`) — Total sales, confirmed/pending/completed KPIs, Recharts Market vs. Buyback price comparison chart, incoming requests, active listings, and earnings overview.
4. **Buyer / Exporter Dashboard** (`/buyer`) — Procurement KPIs, order status tracking with Confirm Delivery & Complete Payment (Demo), and bulk requirement management.
5. **Admin / Farmer Association Dashboard** (`/admin`) — Analytics charts, user verification/status toggles, listing moderation, daily market price editor (Verified vs. Indicative), demand alert publisher, and inquiry inbox.
6. **Marketplace** (`/marketplace`) — Search + filters by crop, village, quality grade, minimum quantity, max price, and sorting.
7. **Product Details** (`/marketplace/:id`) — Crop details, mandi rate comparison, farmer verification card (contact unlocked after confirmation), and interactive purchase request form.
8. **Add / Edit Product Listing** (`/listings/new`, `/listings/:id/edit`) — Full validated CRUD listing form for farmers.
9. **Live Market Prices** (`/prices`) — All 6 flower categories, current vs. previous rate, % change, Verified vs. Indicative badges, and interactive 7-day Recharts trend chart.
10. **Buyback Agreements** (`/buyback`) — Publish buyer bulk requirements, accept as a farmer to generate printable **Digital Buyback Agreement Summary** modals (Fixed-Price & Minimum-Price).
11. **Orders & Tracking** (`/orders`) — Interactive status lifecycle: `Pending → Accepted → Confirmed → Ready for Pickup → Delivered → Payment Completed` (+ `Cancelled`).
12. **Demand Insights** (`/demand`) — Association alerts, festival/wedding demand calendar, crop demand & seasonal Recharts charts, and cultivation suggestions.
13. **Cooperative Aggregation** (`/aggregation`) — Multi-farmer bulk pools (including the 100 kg = 25 + 30 + 20 + 25 kg example) with live progress bars and farmer pledge modal.
14. **Farmer Profile** (`/profile`) — Editable farm info, acreage, experience, crops grown, GI/organic flags, and preview card.
15. **About Us & Contact** (`/about`) — Udupi heritage mission, 7 problem→solution mappings, and working inquiry form stored in the Admin Demo inbox.

---

## Demo Accounts (Password: `demo`)

| Role | Name | Email |
| :--- | :--- | :--- |
| Farmer (Shankarapura) | Ravi Kumar | `ravi@bloommarket.demo` |
| Farmer (Shirva) | Lakshmi | `lakshmi@bloommarket.demo` |
| Farmer (Innanje) | Prakash | `prakash@bloommarket.demo` |
| Farmer (Katapady) | Asha | `asha@bloommarket.demo` |
| Buyer (Wholesaler) | Mangalore Flower Traders | `mangalore@bloommarket.demo` |
| Buyer (Retail) | Bangalore Floral Distributors | `bangalore@bloommarket.demo` |
| Buyer (Wholesaler) | Mumbai Wholesale Flowers | `mumbai@bloommarket.demo` |
| Exporter | Gulf Floral Exports | `gulf@bloommarket.demo` |
| Admin | Udupi Mallige Growers Association | `admin@bloommarket.demo` |

---

## Running Locally

```powershell
# Ensure Node.js is in PATH
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To build for production:

```powershell
npm run build
npm run preview
```

---

## Persistence & Prototype Notice

- Runs automatically in **Local Demo Mode** using browser `localStorage` (`bloommarket_state_v1`), requiring zero API keys or external servers.
- Optional Supabase env keys are documented in `.env.example`.
- All demo users, market prices, demand forecasts, digital agreement summaries, and payment statuses are **sample/simulated prototype data** clearly labeled across the UI.
- Click **Reset Demo Data** in the top bar at any time to restore the fresh Udupi sample dataset.
