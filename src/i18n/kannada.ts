// Offline-ready Kannada (ಕನ್ನಡ) whole-page translation engine for BloomMarket.
// Uses lossless WeakMap storage and in-place textNode.nodeValue updates
// so React DOM reconciliation never breaks when switching languages.

export type Language = 'en' | 'kn';

const LANG_KEY = 'bloommarket_lang';

export function getSavedLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  return localStorage.getItem(LANG_KEY) === 'kn' ? 'kn' : 'en';
}

export function saveLanguage(lang: Language) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(LANG_KEY, lang);
  }
}

// Exact phrase dictionary (English -> Kannada)
const EXACT: Record<string, string> = {
  // Brand & Header
  'BloomMarket': 'ಬ್ಲೂಮ್‌ಮಾರ್ಕೆಟ್',
  'From Our Farms to Your Markets': 'ನಮ್ಮ ತೋಟಗಳಿಂದ ನಿಮ್ಮ ಮಾರುಕಟ್ಟೆಗಳಿಗೆ',
  'SIP Prototype Demo Mode:': 'ಎಸ್‌ಐಪಿ ಮಾದರಿ ಡೆಮೊ ಮೋಡ್:',
  'Sample Udupi users, indicative market prices, simulated agreements & forecasts stored locally.':
    'ಮಾದರಿ ಉಡುಪಿ ಬಳಕೆದಾರರು, ಸೂಚಕ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು, ಅನುಕರಣೆ ಒಪ್ಪಂದಗಳು ಮತ್ತು ಮುನ್ಸೂಚನೆಗಳನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ.',
  'Reset Demo Data': 'ಡೆಮೊ ಡೇಟಾ ಮರುಹೊಂದಿಸಿ',
  'Reset all data back to initial Udupi sample dataset': 'ಎಲ್ಲಾ ಡೇಟಾವನ್ನು ಆರಂಭಿಕ ಉಡುಪಿ ಮಾದರಿ ಡೇಟಾಗೆ ಮರುಹೊಂದಿಸಿ',
  'Marketplace': 'ಮಾರುಕಟ್ಟೆ',
  'Market Prices': 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
  'Buyback': 'ಮರುಖರೀದಿ',
  'Orders': 'ಆರ್ಡರ್‌ಗಳು',
  'Cooperative Pool': 'ಸಹಕಾರಿ ಸಂಗ್ರಹ',
  'Demand Insights': 'ಬೇಡಿಕೆ ಮಾಹಿತಿ',
  'About': 'ನಮ್ಮ ಬಗ್ಗೆ',
  'About & Contact': 'ನಮ್ಮ ಬಗ್ಗೆ ಮತ್ತು ಸಂಪರ್ಕ',
  'About Us & Contact': 'ನಮ್ಮ ಬಗ್ಗೆ ಮತ್ತು ಸಂಪರ್ಕ',
  'Dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  'List Crop': 'ಬೆಳೆ ಸೇರಿಸಿ',
  'Sign In': 'ಲಾಗಿನ್',
  'Get Started': 'ಪ್ರಾರಂಭಿಸಿ',
  'Log In': 'ಲಾಗಿನ್',
  'Log Out': 'ಲಾಗ್ ಔಟ್',
  'Log out': 'ಲಾಗ್ ಔಟ್',
  'Register': 'ನೋಂದಣಿ',
  'My Profile': 'ನನ್ನ ಪ್ರೊಫೈಲ್',
  'Notifications': 'ಸೂಚನೆಗಳು',
  'No notifications yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಸೂಚನೆಗಳಿಲ್ಲ.',
  'Close': 'ಮುಚ್ಚಿ',
  'Platform': 'ವೇದಿಕೆ',
  'Note: College SIP Prototype MVP. All sample profiles, prices, digital agreements, and forecasts are illustrative demo records.':
    'ಗಮನಿಸಿ: ಕಾಲೇಜು ಎಸ್‌ಐಪಿ ಮಾದರಿ ಯೋಜನೆ. ಎಲ್ಲಾ ಪ್ರೊಫೈಲ್‌ಗಳು, ಬೆಲೆಗಳು, ಡಿಜಿಟಲ್ ಒಪ್ಪಂದಗಳು ಮತ್ತು ಮುನ್ಸೂಚನೆಗಳು ಮಾದರಿ ಡೆಮೊ ದಾಖಲೆಗಳಾಗಿವೆ.',

  // Landing Page
  'Udupi GI-Tagged Floriculture Platform • Sample Demo': 'ಉಡುಪಿ ಜಿಐ-ಟ್ಯಾಗ್ ಪುಷ್ಪಕೃಷಿ ವೇದಿಕೆ • ಮಾದರಿ ಡೆಮೊ',
  'Empowering Farmers. Connecting Markets. Securing Futures.': 'ರೈತರ ಸಬಲೀಕರಣ. ಮಾರುಕಟ್ಟೆಗಳ ಸಂಪರ್ಕ. ಭವಿಷ್ಯದ ಭದ್ರತೆ.',
  'From Our Gardens to Your Doorsteps': 'ನಮ್ಮ ತೋಟಗಳಿಂದ ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ',
  'Connecting traditional flower growers with markets through trust, transparency and technology.':
    'ನಂಬಿಕೆ, ಪಾರದರ್ಶಕತೆ ಮತ್ತು ತಂತ್ರಜ್ಞಾನದ ಮೂಲಕ ಸಾಂಪ್ರದಾಯಿಕ ಹೂವು ಬೆಳೆಗಾರರನ್ನು ಮಾರುಕಟ್ಟೆಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇವೆ.',
  'Explore Flowers': 'ಹೂವುಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
  'Join as Farmer': 'ರೈತರಾಗಿ ಸೇರಿ',
  'Become a Buyer': 'ಖರೀದಿದಾರರಾಗಿ',
  'Hoovina Angadi • Udupi & Shankarapura': 'ಹೂವಿನ ಅಂಗಡಿ • ಉಡುಪಿ ಮತ್ತು ಶಂಕರಪುರ',
  'Hoovina Angadi • Udupi': 'ಹೂವಿನ ಅಂಗಡಿ • ಉಡುಪಿ',
  'Hoovina Angadi • Coastal Karnataka': 'ಹೂವಿನ ಅಂಗಡಿ • ಕರಾವಳಿ ಕರ್ನಾಟಕ',
  'Fresh GI-Tagged Udupi Mallige': 'ತಾಜಾ ಜಿಐ-ಟ್ಯಾಗ್ ಉಡುಪಿ ಮಲ್ಲಿಗೆ',
  'Direct From Local Growers': 'ಸ್ಥಳೀಯ ಬೆಳೆಗಾರರಿಂದ ನೇರವಾಗಿ',
  'Shankarapura, Shirva, Innanje & Katapady': 'ಶಂಕರಪುರ, ಶಿರ್ವ, ಇನ್ನಂಜೆ ಮತ್ತು ಕಾಟಪಾಡಿ',
  'GI-tagged Shankarapura buds': 'ಜಿಐ-ಟ್ಯಾಗ್ ಶಂಕರಪುರ ಮೊಗ್ಗುಗಳು',
  'Crimson & coastal garden blooms': 'ಕೆಂಪು ಮತ್ತು ಕರಾವಳಿ ತೋಟದ ಹೂವುಗಳು',
  'Vibrant festival & garland flowers': 'ಹಬ್ಬ ಮತ್ತು ಹಾರಗಳ ಪ್ರಕಾಶಮಾನ ಹೂವುಗಳು',
  'Fresh Morning Harvests': 'ತಾಜಾ ಬೆಳಗಿನ ಕೊಯ್ಲು',
  'Traditional Flower Market Preview': 'ಸಾಂಪ್ರದಾಯಿಕ ಹೂವಿನ ಮಾರುಕಟ್ಟೆ ನೋಟ',
  "Mallige Connect is a digital floriculture marketplace connecting Udupi's traditional flower growers directly with domestic and international buyers through transparent pricing, assured buyback opportunities and smarter market access.":
    'ಬ್ಲೂಮ್‌ಮಾರ್ಕೆಟ್ ಉಡುಪಿಯ ಸಾಂಪ್ರದಾಯಿಕ ಹೂವು ಬೆಳೆಗಾರರನ್ನು ಪಾರದರ್ಶಕ ಬೆಲೆ, ಖಚಿತ ಮರುಖರೀದಿ ಅವಕಾಶಗಳು ಮತ್ತು ಉತ್ತಮ ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶದ ಮೂಲಕ ದೇಶೀಯ ಹಾಗೂ ಅಂತಾರಾಷ್ಟ್ರೀಯ ಖರೀದಿದಾರರೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
  "BloomMarket is a digital floriculture marketplace connecting Udupi's traditional flower growers directly with domestic and international buyers through transparent pricing, assured buyback opportunities and smarter market access.":
    'ಬ್ಲೂಮ್‌ಮಾರ್ಕೆಟ್ ಉಡುಪಿಯ ಸಾಂಪ್ರದಾಯಿಕ ಹೂವು ಬೆಳೆಗಾರರನ್ನು ಪಾರದರ್ಶಕ ಬೆಲೆ, ಖಚಿತ ಮರುಖರೀದಿ ಅವಕಾಶಗಳು ಮತ್ತು ಉತ್ತಮ ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶದ ಮೂಲಕ ದೇಶೀಯ ಹಾಗೂ ಅಂತಾರಾಷ್ಟ್ರೀಯ ಖರೀದಿದಾರರೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುತ್ತದೆ.',
  'Explore Marketplace': 'ಮಾರುಕಟ್ಟೆ ವೀಕ್ಷಿಸಿ',
  'Register as Farmer': 'ರೈತರಾಗಿ ನೋಂದಾಯಿಸಿ',
  'Register as Buyer': 'ಖರೀದಿದಾರರಾಗಿ ನೋಂದಾಯಿಸಿ',
  'Serving Shankarapura, Shirva, Innanje & Katapady growers • Demo accounts ready on Sign In':
    'ಶಂಕರಪುರ, ಶಿರ್ವ, ಇನ್ನಂಜೆ ಮತ್ತು ಕಾಟಪಾಡಿ ಬೆಳೆಗಾರರಿಗೆ ಸೇವೆ • ಲಾಗಿನ್‌ನಲ್ಲಿ ಡೆಮೊ ಖಾತೆಗಳು ಲಭ್ಯ',
  'Udupi Mallige • Sample Mandi Rate': 'ಉಡುಪಿ ಮಲ್ಲಿಗೆ • ಮಾದರಿ ಮಂಡಿ ದರ',
  'Association Verified (Demo)': 'ಸಂಘದಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ (ಡೆಮೊ)',
  'Available Products': 'ಲಭ್ಯವಿರುವ ಉತ್ಪನ್ನಗಳು',
  'Fresh farm lots listed': 'ತಾಜಾ ತೋಟದ ಉತ್ಪನ್ನಗಳು',
  "Today's Mallige Price": 'ಇಂದಿನ ಮಲ್ಲಿಗೆ ಬೆಲೆ',
  'Per kg (Sample indicative)': 'ಪ್ರತಿ ಕೆಜಿಗೆ (ಮಾದರಿ ಸೂಚಕ)',
  'Active Farmers': 'ಸಕ್ರಿಯ ರೈತರು',
  'Across Udupi belt': 'ಉಡುಪಿ ಪ್ರದೇಶದಾದ್ಯಂತ',
  'Confirmed Orders': 'ದೃಢೀಕೃತ ಆರ್ಡರ್‌ಗಳು',
  'Digital buyback agreements': 'ಡಿಜಿಟಲ್ ಮರುಖರೀದಿ ಒಪ್ಪಂದಗಳು',
  'Daily Floriculture Ticker': 'ದೈನಂದಿನ ಪುಷ್ಪಕೃಷಿ ದರಪಟ್ಟಿ',
  "Today's Indicative Market Prices": 'ಇಂದಿನ ಸೂಚಕ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
  'View Full Price Charts': 'ಪೂರ್ಣ ಬೆಲೆ ನಕ್ಷೆ ವೀಕ್ಷಿಸಿ',
  'Direct From Growers': 'ಬೆಳೆಗಾರರಿಂದ ನೇರವಾಗಿ',
  'Featured Marketplace Produce': 'ಪ್ರಮುಖ ಮಾರುಕಟ್ಟೆ ಉತ್ಪನ್ನಗಳು',
  'Browse All Listings': 'ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ',
  'Cooperative Bulk Aggregation': 'ಸಹಕಾರಿ ಸಗಟು ಸಂಗ್ರಹಣೆ',
  'Small Farms. Collective Bargaining Power.': 'ಸಣ್ಣ ತೋಟಗಳು. ಒಗ್ಗಟ್ಟಿನ ಮಾರುಕಟ್ಟೆ ಶಕ್ತಿ.',
  'Individual growers with 15–30 kg lots can pool their fresh Udupi Mallige together to fulfill large wholesale and export-grade orders at higher guaranteed rates.':
    '15–30 ಕೆಜಿ ಬೆಳೆಯುವ ಸಣ್ಣ ರೈತರು ತಮ್ಮ ತಾಜಾ ಉಡುಪಿ ಮಲ್ಲಿಗೆಯನ್ನು ಒಗ್ಗೂಡಿಸಿ ಹೆಚ್ಚಿನ ಖಚಿತ ದರಕ್ಕೆ ದೊಡ್ಡ ಸಗಟು ಮತ್ತು ರಫ್ತು ಆರ್ಡರ್‌ಗಳನ್ನು ಪೂರೈಸಬಹುದು.',
  'View Cooperative Pools': 'ಸಹಕಾರಿ ಸಂಗ್ರಹ ವೀಕ್ಷಿಸಿ',
  'Open Buyback Requirements': 'ತೆರೆದ ಮರುಖರೀದಿ ಬೇಡಿಕೆಗಳು',
  'Active Sample Pool': 'ಸಕ್ರಿಯ ಮಾದರಿ ಸಂಗ್ರಹ',
  'Why BloomMarket': 'ಏಕೆ ಬ್ಲೂಮ್‌ಮಾರ್ಕೆಟ್?',
  'Built Around Real Udupi Grower Challenges': 'ಉಡುಪಿ ಬೆಳೆಗಾರರ ನೈಜ ಸವಾಲುಗಳ ಪರಿಹಾರಕ್ಕಾಗಿ',
  'Replacing opaque intermediary pricing and perishable waste with direct, reliable, transparent trade.':
    'ಮಧ್ಯವರ್ತಿಗಳ ಅಸ್ಪಷ್ಟ ಬೆಲೆ ಮತ್ತು ಹೂವುಗಳ ಹಾಳಾಗುವಿಕೆಯನ್ನು ನೇರ, ವಿಶ್ವಾಸಾರ್ಹ ಮತ್ತು ಪಾರದರ್ಶಕ ವ್ಯಾಪಾರದಿಂದ ಬದಲಾಯಿಸುತ್ತದೆ.',
  'Assured Buyback Agreements': 'ಖಚಿತ ಮರುಖರೀದಿ ಒಪ್ಪಂದಗಳು',
  'Lock fixed-price or minimum-price agreements directly with verified wholesalers and exporters before harvest.':
    'ಕೊಯ್ಲಿಗೆ ಮುನ್ನವೇ ಪರಿಶೀಲಿತ ಸಗಟು ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ರಫ್ತುದಾರರೊಂದಿಗೆ ನಿಗದಿತ ಅಥವಾ ಕನಿಷ್ಠ ಬೆಲೆ ಒಪ್ಪಂದಗಳನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
  'Transparent Daily Prices': 'ಪಾರದರ್ಶಕ ದೈನಂದಿನ ಬೆಲೆಗಳು',
  'Track indicative mandi trends for Udupi Mallige, jasmine, rose, marigold, orchids, and aromatic plants.':
    'ಉಡುಪಿ ಮಲ್ಲಿಗೆ, ಮಲ್ಲಿಗೆ, ಗುಲಾಬಿ, ಚೆಂಡು ಹೂವು, ಆರ್ಕಿಡ್ ಮತ್ತು ಸುಗಂಧ ಸಸ್ಯಗಳ ಸೂಚಕ ಮಂಡಿ ದರಗಳನ್ನು ಗಮನಿಸಿ.',
  'Cooperative Aggregation': 'ಸಹಕಾರಿ ಸಂಗ್ರಹಣೆ',
  'Pool small farm lots across Shankarapura, Shirva, Innanje and Katapady to fulfill 100+ kg bulk export orders.':
    'ಶಂಕರಪುರ, ಶಿರ್ವ, ಇನ್ನಂಜೆ ಮತ್ತು ಕಾಟಪಾಡಿಯ ಸಣ್ಣ ರೈತರ ಉತ್ಪನ್ನಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ 100+ ಕೆಜಿ ರಫ್ತು ಆರ್ಡರ್‌ಗಳನ್ನು ಪೂರೈಸಿ.',
  'Perishable-First Dispatch': 'ತ್ವರಿತ ರವಾನೆ ವ್ಯವಸ್ಥೆ',
  'Match morning harvests with pre-committed buyers within hours to minimize spoilage and unsold losses.':
    'ಹೂವು ಹಾಳಾಗುವುದನ್ನು ಮತ್ತು ನಷ್ಟವನ್ನು ತಪ್ಪಿಸಲು ಬೆಳಗಿನ ಕೊಯ್ಲನ್ನು ಕೆಲವೇ ಗಂಟೆಗಳಲ್ಲಿ ಖರೀದಿದಾರರಿಗೆ ತಲುಪಿಸಿ.',
  'Festival Demand Forecasting': 'ಹಬ್ಬದ ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ',
  'Plan harvests around coastal weddings, temple festivals, and weekend Gulf air-freight surges.':
    'ಕರಾವಳಿ ಮದುವೆಗಳು, ದೇವಸ್ಥಾನದ ಜಾತ್ರೆಗಳು ಮತ್ತು ವಾರಾಂತ್ಯದ ಗಲ್ಫ್ ರಫ್ತು ಬೇಡಿಕೆಗೆ ತಕ್ಕಂತೆ ಕೊಯ್ಲನ್ನು ಯೋಜಿಸಿ.',
  'Farmer Earnings Visibility': 'ರೈತರ ಆದಾಯದ ಸ್ಪಷ್ಟತೆ',
  'Compare accepted buyback prices against open-market rates with clean transaction tracking.':
    'ಸ್ವೀಕರಿಸಿದ ಮರುಖರೀದಿ ಬೆಲೆಗಳನ್ನು ಮುಕ್ತ ಮಾರುಕಟ್ಟೆ ದರಗಳೊಂದಿಗೆ ಹೋಲಿಸಿ ಮತ್ತು ವಹಿವಾಟುಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.',

  // Crops & Categories
  'Udupi Mallige': 'ಉಡುಪಿ ಮಲ್ಲಿಗೆ',
  'Other Jasmine Varieties': 'ಇತರ ಮಲ್ಲಿಗೆ ತಳಿಗಳು',
  'Other Jasmine': 'ಇತರ ಮಲ್ಲಿಗೆ',
  'Rose': 'ಗುಲಾಬಿ',
  'Marigold': 'ಚೆಂಡು ಹೂವು',
  'Orchids': 'ಆರ್ಕಿಡ್‌ಗಳು',
  'Medicinal & Aromatic Plants': 'ಔಷಧೀಯ ಮತ್ತು ಸುಗಂಧ ಸಸ್ಯಗಳು',
  'Aromatic Herbs': 'ಸುಗಂಧ ಸಸ್ಯಗಳು',
  'All Crops': 'ಎಲ್ಲಾ ಬೆಳೆಗಳು',
  'All Villages': 'ಎಲ್ಲಾ ಗ್ರಾಮಗಳು',
  'All Grades': 'ಎಲ್ಲಾ ದರ್ಜೆಗಳು',
  'Export Grade': 'ರಫ್ತು ದರ್ಜೆ',
  'Grade A': 'ದರ್ಜೆ ಎ',
  'Grade B': 'ದರ್ಜೆ ಬಿ',

  // Locations & Units
  'Shankarapura': 'ಶಂಕರಪುರ',
  'Shirva': 'ಶಿರ್ವ',
  'Innanje': 'ಇನ್ನಂಜೆ',
  'Katapady': 'ಕಾಟಪಾಡಿ',
  'Kaup': 'ಕಾಪು',
  'Udupi Town': 'ಉಡುಪಿ ನಗರ',
  'Kundapura': 'ಕುಂದಾಪುರ',
  'Brahmavar': 'ಬ್ರಹ್ಮಾವರ',
  'Mangalore': 'ಮಂಗಳೂರು',
  'Bengaluru': 'ಬೆಂಗಳೂರು',
  'Mumbai': 'ಮುಂಬೈ',
  'kg': 'ಕೆಜಿ',
  'atte': 'ಅಟ್ಟೆ',
  'bunches': 'ಕಟ್ಟುಗಳು',
  'stems': 'ಕಾಂಡಗಳು',

  // Badges & Statuses
  'Available': 'ಲಭ್ಯವಿದೆ',
  'Low Stock': 'ಕಡಿಮೆ ದಾಸ್ತಾನು',
  'Sold Out': 'ಮಾರಾಟವಾಗಿದೆ',
  'Pending Review': 'ಪರಿಶೀಲನೆಯಲ್ಲಿದೆ',
  'Rejected': 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
  'Pending': 'ಬಾಕಿ ಇದೆ',
  'Accepted': 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
  'Confirmed': 'ದೃಢೀಕರಿಸಲಾಗಿದೆ',
  'Ready for Pickup': 'ಸಂಗ್ರಹಕ್ಕೆ ಸಿದ್ಧ',
  'Delivered': 'ವಿತರಿಸಲಾಗಿದೆ',
  'Payment Completed': 'ಪಾವತಿ ಪೂರ್ಣಗೊಂಡಿದೆ',
  'Cancelled': 'ರದ್ದುಗೊಂಡಿದೆ',
  'Unpaid': 'ಪಾವತಿಸಿಲ್ಲ',
  'Escrow Initiated (Demo)': 'ಎಸ್ಕ್ರೋ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ (ಡೆಮೊ)',
  'Paid (Demo)': 'ಪಾವತಿಸಲಾಗಿದೆ (ಡೆಮೊ)',
  'Refunded (Demo)': 'ಮರುಪಾವತಿಸಲಾಗಿದೆ (ಡೆಮೊ)',
  'Fixed-Price': 'ನಿಗದಿತ ಬೆಲೆ',
  'Minimum-Price': 'ಕನಿಷ್ಠ ಬೆಲೆ',
  'Fixed-Price Agreement': 'ನಿಗದಿತ ಬೆಲೆ ಒಪ್ಪಂದ',
  'Minimum-Price Guarantee': 'ಕನಿಷ್ಠ ಬೆಲೆ ಖಾತರಿ',
  'Verified': 'ಪರಿಶೀಲಿತ',
  'Unverified': 'ಪರಿಶೀಲಿಸಿಲ್ಲ',
  'Verified Farmer': 'ಪರಿಶೀಲಿತ ರೈತ',
  'Association Verified': 'ಸಂಘದಿಂದ ಪರಿಶೀಲಿತ',
  'Indicative': 'ಸೂಚಕ',
  'Indicative (Demo)': 'ಸೂಚಕ (ಡೆಮೊ)',
  'Indicative Prototype Estimate': 'ಸೂಚಕ ಮಾದರಿ ಅಂದಾಜು',
  'Indicative Prototype Prices': 'ಸೂಚಕ ಮಾದರಿ ಬೆಲೆಗಳು',
  'GI Tagged': 'ಜಿಐ ಟ್ಯಾಗ್',
  'Organic': 'ಸಾವಯವ',
  'Open': 'ತೆರೆದಿದೆ',
  'Partially Filled': 'ಭಾಗಶಃ ಭರ್ತಿಯಾಗಿದೆ',
  'Fulfilled': 'ಪೂರ್ಣಗೊಂಡಿದೆ',
  'Completed': 'ಪೂರ್ಣಗೊಂಡಿದೆ',
  'Active': 'ಸಕ್ರಿಯ',
  'Suspended': 'ಅಮಾನತು',
  'Very High': 'ಅತಿ ಹೆಚ್ಚು',
  'High': 'ಹೆಚ್ಚು',
  'Moderate': 'ಮಧ್ಯಮ',
  'Steady': 'ಸ್ಥಿರ',
  'Critical': 'ಅತ್ಯಗತ್ಯ',
  'Medium': 'ಮಧ್ಯಮ',

  // Auth Page
  'Sign In to BloomMarket': 'ಬ್ಲೂಮ್‌ಮಾರ್ಕೆಟ್‌ಗೆ ಲಾಗಿನ್ ಆಗಿ',
  'Create Your Demo Account': 'ನಿಮ್ಮ ಡೆಮೊ ಖಾತೆ ರಚಿಸಿ',
  'Sample local authentication persisted in browser storage.': 'ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆಯಲ್ಲಿ ಉಳಿಸಲಾಗುವ ಮಾದರಿ ಲಾಗಿನ್ ವ್ಯವಸ್ಥೆ.',
  'Email Address': 'ಇಮೇಲ್ ವಿಳಾಸ',
  'Email Address *': 'ಇಮೇಲ್ ವಿಳಾಸ *',
  'Password': 'ಪಾಸ್‌ವರ್ಡ್',
  'Password *': 'ಪಾಸ್‌ವರ್ಡ್ *',
  'Demo account password is': 'ಡೆಮೊ ಖಾತೆ ಪಾಸ್‌ವರ್ಡ್:',
  'I am registering as': 'ನಾನು ನೋಂದಾಯಿಸುತ್ತಿರುವುದು',
  'Farmer': 'ರೈತ',
  'Sell flowers directly': 'ಹೂವುಗಳನ್ನು ನೇರವಾಗಿ ಮಾರಾಟ ಮಾಡಿ',
  'Buyer / Exporter': 'ಖರೀದಿದಾರ / ರಫ್ತುದಾರ',
  'Procure & buyback': 'ಖರೀದಿ ಮತ್ತು ಮರುಖರೀದಿ',
  'Full Name *': 'ಪೂರ್ಣ ಹೆಸರು *',
  'Full Name': 'ಪೂರ್ಣ ಹೆಸರು',
  'Phone (Sample) *': 'ಫೋನ್ (ಮಾದರಿ) *',
  'Phone (Sample)': 'ಫೋನ್ (ಮಾದರಿ)',
  'Farm Name': 'ತೋಟದ ಹೆಸರು',
  'Company Name': 'ಕಂಪನಿ ಹೆಸರು',
  'Village / City *': 'ಗ್ರಾಮ / ನಗರ *',
  'Village / Location': 'ಗ್ರಾಮ / ಸ್ಥಳ',
  'Buyer Type': 'ಖರೀದಿದಾರರ ವಿಧ',
  'Wholesaler': 'ಸಗಟು ವ್ಯಾಪಾರಿ',
  'Exporter': 'ರಫ್ತುದಾರ',
  'Retail Chain': 'ಚಿಲ್ಲರೆ ಮಾರಾಟ ಸರಣಿ',
  'Temple / Event Supplier': 'ದೇವಸ್ಥಾನ / ಕಾರ್ಯಕ್ರಮ ಪೂರೈಕೆದಾರ',
  'Create Account & Continue': 'ಖಾತೆ ರಚಿಸಿ ಮತ್ತು ಮುಂದುವರಿಯಿರಿ',
  'Quick One-Click Demo Access': 'ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ತ್ವರಿತ ಡೆಮೊ ಪ್ರವೇಶ',
  'For SIP Demo Day presentations, click any sample role below to sign in instantly and test the end-to-end buyback workflow.':
    'ಎಸ್‌ಐಪಿ ಡೆಮೊ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ, ಕೆಳಗಿನ ಯಾವುದೇ ಮಾದರಿ ಪಾತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ ತಕ್ಷಣ ಲಾಗಿನ್ ಆಗಿ.',
  'Farmer Demo': 'ರೈತ ಡೆಮೊ',
  'Buyer Demo': 'ಖರೀದಿದಾರ ಡೆಮೊ',
  'Exporter Demo': 'ರಫ್ತುದಾರ ಡೆಮೊ',
  'Admin Demo': 'ಆಡ್ಮಿನ್ ಡೆಮೊ',
  'Suggested SIP Demo Flow': 'ಸೂಚಿಸಲಾದ ಎಸ್‌ಐಪಿ ಡೆಮೊ ಹಂತಗಳು',
  'Ravi Kumar': 'ರವಿಕುಮಾರ್',
  'Lakshmi': 'ಲಕ್ಷ್ಮಿ',
  'Prakash': 'ಪ್ರಕಾಶ್',
  'Asha': 'ಆಶಾ',
  'Mangalore Flower Traders': 'ಮಂಗಳೂರು ಫ್ಲವರ್ ಟ್ರೇಡರ್ಸ್',
  'Gulf Floral Exports': 'ಗಲ್ಫ್ ಫ್ಲೋರಲ್ ಎಕ್ಸ್‌ಪೋರ್ಟ್ಸ್',
  'Udupi Growers Association': 'ಉಡುಪಿ ಬೆಳೆಗಾರರ ಸಂಘ',
  'Udupi Mallige Growers Association': 'ಉಡುಪಿ ಮಲ್ಲಿಗೆ ಬೆಳೆಗಾರರ ಸಂಘ',

  // Marketplace & Listing
  'Digital Floriculture Marketplace': 'ಡಿಜಿಟಲ್ ಪುಷ್ಪಕೃಷಿ ಮಾರುಕಟ್ಟೆ',
  'Browse Fresh Udupi Produce': 'ತಾಜಾ ಉಡುಪಿ ಉತ್ಪನ್ನಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
  'Add Product Listing': 'ಹೊಸ ಉತ್ಪನ್ನ ಸೇರಿಸಿ',
  'Post Bulk Buyback Requirement': 'ಸಗಟು ಮರುಖರೀದಿ ಬೇಡಿಕೆ ಪ್ರಕಟಿಸಿ',
  'Search Udupi Mallige, farmer name, village (e.g. Shankarapura)...':
    'ಉಡುಪಿ ಮಲ್ಲಿಗೆ, ರೈತರ ಹೆಸರು, ಗ್ರಾಮ ಹುಡುಕಿ (ಉದಾ. ಶಂಕರಪುರ)...',
  'Sort: Newest First': 'ವಿಂಗಡಿಸಿ: ಹೊಸದು ಮೊದಲು',
  'Price: Low to High': 'ಬೆಲೆ: ಕಡಿಮೆಯಿಂದ ಹೆಚ್ಚು',
  'Price: High to Low': 'ಬೆಲೆ: ಹೆಚ್ಚಿನಿಂದ ಕಡಿಮೆ',
  'Quantity: Largest First': 'ಪ್ರಮಾಣ: ದೊಡ್ಡದು ಮೊದಲು',
  'Filters': 'ಫಿಲ್ಟರ್‌ಗಳು',
  'Crop': 'ಬೆಳೆ',
  'Location': 'ಸ್ಥಳ',
  'Quality Grade': 'ಗುಣಮಟ್ಟದ ದರ್ಜೆ',
  'Min Qty': 'ಕನಿಷ್ಠ ಪ್ರಮಾಣ',
  'Max Price (₹)': 'ಗರಿಷ್ಠ ಬೆಲೆ (₹)',
  'Reset': 'ಮರುಹೊಂದಿಸಿ',
  'Reset Filters': 'ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ',
  'Expected Price': 'ನಿರೀಕ್ಷಿತ ಬೆಲೆ',
  'View & Buy →': 'ನೋಡಿ ಮತ್ತು ಖರೀದಿಸಿ →',
  'No matching produce found': 'ಹೊಂದಾಣಿಕೆಯಾಗುವ ಉತ್ಪನ್ನಗಳು ಸಿಗಲಿಲ್ಲ',
  'Back to Marketplace': 'ಮಾರುಕಟ್ಟೆಗೆ ಹಿಂತಿರುಗಿ',
  'Back to Farmer Dashboard': 'ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ',
  'Harvest Date': 'ಕೊಯ್ಲು ದಿನಾಂಕ',
  'Harvest Date *': 'ಕೊಯ್ಲು ದಿನಾಂಕ *',
  'Shelf Life': 'ಬಾಳಿಕೆ ಅವಧಿ',
  'Shelf Life (hrs)': 'ಬಾಳಿಕೆ ಅವಧಿ (ಗಂಟೆಗಳು)',
  'Origin': 'ಮೂಲ',
  'Place Purchase Request': 'ಖರೀದಿ ವಿನಂತಿ ಸಲ್ಲಿಸಿ',
  'Send Purchase Request': 'ಖರೀದಿ ವಿನಂತಿ ಕಳುಹಿಸಿ',
  'Proposed Price (₹) *': 'ಪ್ರಸ್ತಾವಿತ ಬೆಲೆ (₹) *',
  'Agreement Type': 'ಒಪ್ಪಂದದ ವಿಧ',
  'Expected Delivery Date': 'ನಿರೀಕ್ಷಿತ ವಿತರಣಾ ದಿನಾಂಕ',
  'Delivery / Pickup Hub': 'ವಿತರಣೆ / ಸಂಗ್ರಹಣಾ ಕೇಂದ್ರ',
  'Quality Requirements': 'ಗುಣಮಟ್ಟದ ಅಗತ್ಯಗಳು',
  'Notes (Optional)': 'ಟಿಪ್ಪಣಿಗಳು (ಐಚ್ಛಿಕ)',
  'Estimated Agreement Value': 'ಅಂದಾಜು ಒಪ್ಪಂದ ಮೌಲ್ಯ',
  'Edit Listing': 'ಉತ್ಪನ್ನ ತಿದ್ದುಪಡಿ',
  'Delete Listing': 'ಉತ್ಪನ್ನ ಅಳಿಸಿ',
  'Delete': 'ಅಳಿಸಿ',
  'Edit': 'ತಿದ್ದುಪಡಿ',
  'View': 'ವೀಕ್ಷಿಸಿ',
  'Save Changes': 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ',
  'Publish Listing to Marketplace': 'ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಪ್ರಕಟಿಸಿ',
  'List Your Flowers on BloomMarket': 'ನಿಮ್ಮ ಹೂವುಗಳನ್ನು ಬ್ಲೂಮ್‌ಮಾರ್ಕೆಟ್‌ನಲ್ಲಿ ಪಟ್ಟಿ ಮಾಡಿ',
  'Edit Product Listing': 'ಉತ್ಪನ್ನ ಪಟ್ಟಿ ತಿದ್ದುಪಡಿ',
  'Crop Category *': 'ಬೆಳೆ ವರ್ಗ *',
  'Farm Location *': 'ತೋಟದ ಸ್ಥಳ *',
  'Listing Title *': 'ಪಟ್ಟಿಯ ಶೀರ್ಷಿಕೆ *',
  'Quantity *': 'ಪ್ರಮಾಣ *',
  'Quantity': 'ಪ್ರಮಾಣ',
  'Unit': 'ಘಟಕ',
  'Availability': 'ಲಭ್ಯತೆ',
  'Description & Packaging Details *': 'ವಿವರಣೆ ಮತ್ತು ಪ್ಯಾಕಿಂಗ್ ವಿವರಗಳು *',
  'Cancel': 'ರದ್ದುಮಾಡಿ',

  // Dashboards
  'Farmer Dashboard': 'ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  'Buyer / Exporter Dashboard': 'ಖರೀದಿದಾರ / ರಫ್ತುದಾರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  'Admin & Farmer Association Portal': 'ಆಡ್ಮಿನ್ ಮತ್ತು ರೈತ ಸಂಘ ಪೋರ್ಟಲ್',
  'Total Confirmed Sales': 'ಒಟ್ಟು ದೃಢೀಕೃತ ಮಾರಾಟ',
  'Sample demo earnings': 'ಮಾದರಿ ಡೆಮೊ ಆದಾಯ',
  'Confirmed / Active': 'ದೃಢೀಕೃತ / ಸಕ್ರಿಯ',
  'Buyback orders in progress': 'ಪ್ರಗತಿಯಲ್ಲಿರುವ ಮರುಖರೀದಿ ಆರ್ಡರ್‌ಗಳು',
  'Pending Requests': 'ಬಾಕಿ ವಿನಂತಿಗಳು',
  'Awaiting your response': 'ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ',
  'Completed Transactions': 'ಪೂರ್ಣಗೊಂಡ ವಹಿವಾಟುಗಳು',
  'Payment completed (demo)': 'ಪಾವತಿ ಪೂರ್ಣಗೊಂಡಿದೆ (ಡೆಮೊ)',
  'Join Cooperative Pool': 'ಸಹಕಾರಿ ಸಂಗ್ರಹಕ್ಕೆ ಸೇರಿ',
  'Action Needed': 'ಕ್ರಮ ಅಗತ್ಯ',
  'Accept & Confirm': 'ಸ್ವೀಕರಿಸಿ ಮತ್ತು ದೃಢೀಕರಿಸಿ',
  'Accept & Confirm Agreement': 'ಒಪ್ಪಂದ ಸ್ವೀಕರಿಸಿ ದೃಢೀಕರಿಸಿ',
  'Accept & Generate Agreement': 'ಸ್ವೀಕರಿಸಿ ಒಪ್ಪಂದ ರಚಿಸಿ',
  'Reject': 'ತಿರಸ್ಕರಿಸಿ',
  'Market Rate vs. Buyback Price': 'ಮಾರುಕಟ್ಟೆ ದರ vs ಮರುಖರೀದಿ ಬೆಲೆ',
  'Demo Data': 'ಡೆಮೊ ಡೇಟಾ',
  'Open Buyback Demands': 'ತೆರೆದ ಮರುಖರೀದಿ ಬೇಡಿಕೆಗಳು',
  'View All →': 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ →',
  'My Orders & Agreements': 'ನನ್ನ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಒಪ್ಪಂದಗಳು',
  'Full Tracking →': 'ಪೂರ್ಣ ಟ್ರ್ಯಾಕಿಂಗ್ →',
  'Agreement': 'ಒಪ್ಪಂದ',
  'Browse Marketplace': 'ಮಾರುಕಟ್ಟೆ ವೀಕ್ಷಿಸಿ',
  'Publish Buyback Requirement': 'ಮರುಖರೀದಿ ಬೇಡಿಕೆ ಪ್ರಕಟಿಸಿ',
  'Committed Procurement': 'ಒಪ್ಪಿತ ಖರೀದಿ ಮೌಲ್ಯ',
  'Active Orders': 'ಸಕ್ರಿಯ ಆರ್ಡರ್‌ಗಳು',
  'Published Requirements': 'ಪ್ರಕಟಿತ ಬೇಡಿಕೆಗಳು',
  'Completed Deals': 'ಪೂರ್ಣಗೊಂಡ ವ್ಯವಹಾರಗಳು',
  'Purchase Orders & Buyback Agreements': 'ಖರೀದಿ ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಮರುಖರೀದಿ ಒಪ್ಪಂದಗಳು',
  'Confirm Delivery': 'ವಿತರಣೆ ದೃಢೀಕರಿಸಿ',
  'Complete Payment': 'ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸಿ',
  'Complete Payment (Demo)': 'ಪಾವತಿ ಪೂರ್ಣಗೊಳಿಸಿ (ಡೆಮೊ)',
  'Mark Ready for Pickup': 'ಸಂಗ್ರಹಕ್ಕೆ ಸಿದ್ಧ ಎಂದು ಗುರುತಿಸಿ',
  'Registered Farmers': 'ನೋಂದಾಯಿತ ರೈತರು',
  'Active Listings': 'ಸಕ್ರಿಯ ಪಟ್ಟಿಗಳು',
  'Platform GMV (Demo)': 'ಒಟ್ಟು ವಹಿವಾಟು (ಡೆಮೊ)',
  'Verified Prices': 'ಪರಿಶೀಲಿತ ಬೆಲೆಗಳು',
  'Analytics': 'ವಿಶ್ಲೇಷಣೆ',
  'Daily Prices': 'ದೈನಂದಿನ ಬೆಲೆಗಳು',
  'Demand Alerts': 'ಬೇಡಿಕೆ ಎಚ್ಚರಿಕೆಗಳು',
  'Supply vs. Open Buyback Demand': 'ಪೂರೈಕೆ vs ತೆರೆದ ಮರುಖರೀದಿ ಬೇಡಿಕೆ',
  'Contact Inquiries (Demo Inbox)': 'ಸಂಪರ್ಕ ವಿಚಾರಣೆಗಳು (ಡೆಮೊ)',
  'Manage Daily Market Prices': 'ದೈನಂದಿನ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
  'Save & Verify': 'ಉಳಿಸಿ ಮತ್ತು ಪರಿಶೀಲಿಸಿ',
  'Save Indicative': 'ಸೂಚಕವಾಗಿ ಉಳಿಸಿ',
  'Approve': 'ಅನುಮೋದಿಸಿ',
  'Verify Account': 'ಖಾತೆ ಪರಿಶೀಲಿಸಿ',
  'Revoke Verify': 'ಪರಿಶೀಲನೆ ರದ್ದು',
  'Deactivate': 'ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ',
  'Activate': 'ಸಕ್ರಿಯಗೊಳಿಸಿ',

  // Market Prices Page
  'Live Market Price Dashboard': 'ನೇರ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  'Daily Floriculture Prices — Udupi Ecosystem': 'ದೈನಂದಿನ ಪುಷ್ಪಕೃಷಿ ಬೆಲೆಗಳು — ಉಡುಪಿ ಪ್ರದೇಶ',
  'Current Price': 'ಪ್ರಸ್ತುತ ಬೆಲೆ',
  '7-Day Indicative Price Trend': '7-ದಿನಗಳ ಸೂಚಕ ಬೆಲೆ ಪ್ರವೃತ್ತಿ',
  'All Crops Price Summary': 'ಎಲ್ಲಾ ಬೆಳೆಗಳ ಬೆಲೆ ಸಾರಾಂಶ',
  'Current': 'ಪ್ರಸ್ತುತ',
  'Previous': 'ಹಿಂದಿನ',
  'Change': 'ಬದಲಾವಣೆ',
  'Market': 'ಮಾರುಕಟ್ಟೆ',
  'Status': 'ಸ್ಥಿತಿ',
  'Updated': 'ನವೀಕರಿಸಲಾಗಿದೆ',

  // Buyback & Orders
  'Core Assured Buyback System': 'ಮುಖ್ಯ ಖಚಿತ ಮರುಖರೀದಿ ವ್ಯವಸ್ಥೆ',
  'Digital Buyback Agreements': 'ಡಿಜಿಟಲ್ ಮರುಖರೀದಿ ಒಪ್ಪಂದಗಳು',
  'Simulated Digital Agreements': 'ಅನುಕರಣಿತ ಡಿಜಿಟಲ್ ಒಪ್ಪಂದಗಳು',
  'Digital Buyback Agreement Summary': 'ಡಿಜಿಟಲ್ ಮರುಖರೀದಿ ಒಪ್ಪಂದ ಸಾರಾಂಶ',
  'Simulated Prototype Agreement:': 'ಅನುಕರಣಿತ ಮಾದರಿ ಒಪ್ಪಂದ:',
  'Print / Save PDF': 'ಮುದ್ರಿಸಿ / PDF ಉಳಿಸಿ',
  'Close Summary': 'ಸಾರಾಂಶ ಮುಚ್ಚಿ',
  'Seller / Farmer': 'ಮಾರಾಟಗಾರ / ರೈತ',
  'Agreed Produce & Pricing Terms': 'ಒಪ್ಪಿದ ಉತ್ಪನ್ನ ಮತ್ತು ಬೆಲೆ ನಿಯಮಗಳು',
  'Agreed Price': 'ಒಪ್ಪಿದ ಬೆಲೆ',
  'Total Estimated Value': 'ಒಟ್ಟು ಅಂದಾಜು ಮೌಲ್ಯ',
  'Delivery Date & Hub': 'ವಿತರಣಾ ದಿನಾಂಕ ಮತ್ತು ಕೇಂದ್ರ',
  'Agreement Lifecycle Progress': 'ಒಪ್ಪಂದದ ಪ್ರಗತಿ ಹಂತಗಳು',
  'Activity Audit Log (Demo)': 'ಚಟುವಟಿಕೆ ದಾಖಲೆ (ಡೆಮೊ)',
  'Interactive Order Management': 'ಆರ್ಡರ್ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆ',
  'Orders & Fulfillment Tracking': 'ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ವಿತರಣೆ ಟ್ರ್ಯಾಕಿಂಗ್',
  'View Digital Agreement': 'ಡಿಜಿಟಲ್ ಒಪ್ಪಂದ ನೋಡಿ',
  'Order ID': 'ಆರ್ಡರ್ ಐಡಿ',
  'Agreement ID': 'ಒಪ್ಪಂದ ಐಡಿ',
  'Total Value': 'ಒಟ್ಟು ಮೌಲ್ಯ',
  'Delivery Hub': 'ವಿತರಣಾ ಕೇಂದ್ರ',
  'Cancel Request': 'ವಿನಂತಿ ರದ್ದುಮಾಡಿ',
  'Accept Buyback Requirement': 'ಮರುಖರೀದಿ ಬೇಡಿಕೆ ಸ್ವೀಕರಿಸಿ',
  'Confirm Agreement': 'ಒಪ್ಪಂದ ದೃಢೀಕರಿಸಿ',
  'Proposed Buyback Rate': 'ಪ್ರಸ್ತಾವಿತ ಮರುಖರೀದಿ ದರ',
  'Delivery': 'ವಿತರಣೆ',
  'Quality Spec:': 'ಗುಣಮಟ್ಟ ವಿವರ:',
  'Fully Committed': 'ಪೂರ್ಣವಾಗಿ ಒಪ್ಪಲಾಗಿದೆ',
  'Open for farmers': 'ರೈತರಿಗೆ ತೆರೆದಿದೆ',
  'Sign In as Farmer to Accept': 'ಸ್ವೀಕರಿಸಲು ರೈತರಾಗಿ ಲಾಗಿನ್ ಆಗಿ',

  // Aggregation
  'Farmer Cooperative Aggregation': 'ರೈತ ಸಹಕಾರಿ ಸಂಗ್ರಹಣೆ',
  'Collective Bulk Order Pools': 'ಸಾಮೂಹಿಕ ಸಗಟು ಆರ್ಡರ್ ಸಂಗ್ರಹಗಳು',
  'Create Bulk Pool': 'ಸಗಟು ಸಂಗ್ರಹ ರಚಿಸಿ',
  'Collective Rate': 'ಸಾಮೂಹಿಕ ದರ',
  'Total Collected': 'ಒಟ್ಟು ಸಂಗ್ರಹ',
  'Remaining': 'ಬಾಕಿ ಇದೆ',
  'Order Completion': 'ಆರ್ಡರ್ ಪೂರ್ಣತೆ',
  'Contribute My Produce': 'ನನ್ನ ಉತ್ಪನ್ನ ನೀಡಿ',
  'Contribute to Bulk Pool': 'ಸಗಟು ಸಂಗ್ರಹಕ್ಕೆ ಕೊಡುಗೆ ನೀಡಿ',
  'Confirm Pledge': 'ಕೊಡುಗೆ ದೃಢೀಕರಿಸಿ',
  '100% Pool Complete': '100% ಸಂಗ್ರಹ ಪೂರ್ಣ',
  'Open for Contributions': 'ಕೊಡುಗೆಗಳಿಗೆ ತೆರೆದಿದೆ',
  'Bulk goal achieved — ready for dispatch!': 'ಸಗಟು ಗುರಿ ಪೂರ್ಣ — ರವಾನೆಗೆ ಸಿದ್ಧ!',

  // Demand Insights
  'Demand Forecasting & Market Intelligence': 'ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿ',
  'Floriculture Demand Insights': 'ಪುಷ್ಪಕೃಷಿ ಬೇಡಿಕೆ ವಿಶ್ಲೇಷಣೆ',
  'Illustrative Prototype Estimates': 'ಮಾದರಿ ಅಂದಾಜು ಮುನ್ಸೂಚನೆಗಳು',
  'High-Demand Alerts from Association': 'ಸಂಘದಿಂದ ಹೆಚ್ಚಿನ ಬೇಡಿಕೆ ಎಚ್ಚರಿಕೆಗಳು',
  'Expected Demand by Crop': 'ಬೆಳೆಯ ಪ್ರಕಾರ ನಿರೀಕ್ಷಿತ ಬೇಡಿಕೆ',
  'Seasonal Demand Trends (Annual)': 'ಋತುಮಾನದ ಬೇಡಿಕೆ ಪ್ರವೃತ್ತಿ (ವಾರ್ಷಿಕ)',
  'Upcoming Festival & Wedding Calendar': 'ಮುಂಬರುವ ಹಬ್ಬ ಮತ್ತು ಮದುವೆ ಕ್ಯಾಲೆಂಡರ್',
  'Suggested Crops for Future Cultivation': 'ಭವಿಷ್ಯದ ಕೃಷಿಗೆ ಸೂಚಿಸಲಾದ ಬೆಳೆಗಳು',

  // Profile & About
  'Account & Profile': 'ಖಾತೆ ಮತ್ತು ಪ್ರೊಫೈಲ್',
  'Farmer Profile': 'ರೈತ ಪ್ರೊಫೈಲ್',
  'Account Profile': 'ಖಾತೆ ಪ್ರೊಫೈಲ್',
  'Edit Profile Details': 'ಪ್ರೊಫೈಲ್ ವಿವರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ',
  'Crops Grown': 'ಬೆಳೆಯುವ ಬೆಳೆಗಳು',
  'Farm Area (Acres)': 'ತೋಟದ ವಿಸ್ತೀರ್ಣ (ಎಕರೆ)',
  'Years of Experience': 'ಅನುಭವದ ವರ್ಷಗಳು',
  'About Your Farm': 'ನಿಮ್ಮ ತೋಟದ ಬಗ್ಗೆ',
  'Save Profile Changes': 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ',
  'About BloomMarket': 'ಬ್ಲೂಮ್‌ಮಾರ್ಕೆಟ್ ಬಗ್ಗೆ',
  "Preserving Udupi's GI-Tagged Floriculture Heritage With Modern Trade Technology":
    'ಆಧುನಿಕ ವ್ಯಾಪಾರ ತಂತ್ರಜ್ಞಾನದೊಂದಿಗೆ ಉಡುಪಿಯ ಜಿಐ-ಟ್ಯಾಗ್ ಪುಷ್ಪಕೃಷಿ ಪರಂಪರೆಯ ಸಂರಕ್ಷಣೆ',
  'Why We Built This': 'ನಾವು ಇದನ್ನು ಏಕೆ ನಿರ್ಮಿಸಿದೆವು',
  'Solving 7 Core Challenges Faced by Udupi Growers': 'ಉಡುಪಿ ಬೆಳೆಗಾರರು ಎದುರಿಸುವ 7 ಪ್ರಮುಖ ಸವಾಲುಗಳ ಪರಿಹಾರ',
  'Contact the Prototype Team': 'ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ',
  'Send an Inquiry': 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ',
  'Your Name *': 'ನಿಮ್ಮ ಹೆಸರು *',
  'Email *': 'ಇಮೇಲ್ *',
  'I am a': 'ನಾನು',
  'Message *': 'ಸಂದೇಶ *',
  'Submit Inquiry': 'ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ',

  // Common misc
  'Action': 'ಕ್ರಮ',
  'Actions': 'ಕ್ರಮಗಳು',
  'All': 'ಎಲ್ಲಾ',
  'Buyer': 'ಖರೀದಿದಾರ',
  'Total': 'ಒಟ್ಟು',
  'User': 'ಬಳಕೆದಾರ',
  'Verification': 'ಪರಿಶೀಲನೆ',
  'Account Status': 'ಖಾತೆ ಸ್ಥಿತಿ',
  'Role & Location': 'ಪಾತ್ರ ಮತ್ತು ಸ್ಥಳ',
  'Qty & Price': 'ಪ್ರಮಾಣ ಮತ್ತು ಬೆಲೆ',
  'Qty & Rate': 'ಪ್ರಮಾಣ ಮತ್ತು ದರ',
  'Qty & Value': 'ಪ್ರಮಾಣ ಮತ್ತು ಮೌಲ್ಯ',
  'Moderation': 'ಪರಿಶೀಲನೆ',
  'Listing': 'ಪಟ್ಟಿ',
  'Priority': 'ಆದ್ಯತೆ',
  'Period': 'ಅವಧಿ',
  'Sign In as Admin': 'ಆಡ್ಮಿನ್ ಆಗಿ ಲಾಗಿನ್ ಆಗಿ',
  'Sign In as Buyer': 'ಖರೀದಿದಾರರಾಗಿ ಲಾಗಿನ್ ಆಗಿ',
  'Sign In as Farmer': 'ರೈತರಾಗಿ ಲಾಗಿನ್ ಆಗಿ',
  'Go to Sign In': 'ಲಾಗಿನ್‌ಗೆ ಹೋಗಿ',
  'Switch Account': 'ಖಾತೆ ಬದಲಿಸಿ',
  'Prototype Demonstration Mode': 'ಮಾದರಿ ಡೆಮೊ ಮೋಡ್',
  'Orders & Tracking': 'ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್',
  'Live Market Prices': 'ನೇರ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು',
  'Buyback Agreements': 'ಮರುಖರೀದಿ ಒಪ್ಪಂದಗಳು',
  'Create Pool': 'ಸಂಗ್ರಹ ರಚಿಸಿ',
  'Create Collective Bulk Pool': 'ಸಾಮೂಹಿಕ ಸಗಟು ಸಂಗ್ರಹ ರಚಿಸಿ',
  'Pool Title *': 'ಸಂಗ್ರಹದ ಶೀರ್ಷಿಕೆ *',
  'Target (kg)': 'ಗುರಿ (ಕೆಜಿ)',
  'Price (₹/kg)': 'ಬೆಲೆ (₹/ಕೆಜಿ)',
  'Collection Hub': 'ಸಂಗ್ರಹಣಾ ಕೇಂದ್ರ',
  'Publish Demand Alert': 'ಬೇಡಿಕೆ ಎಚ್ಚರಿಕೆ ಪ್ರಕಟಿಸಿ',
  'Publish to Demand Insights': 'ಬೇಡಿಕೆ ಮಾಹಿತಿಗೆ ಪ್ರಕಟಿಸಿ',
  'Alert Title *': 'ಎಚ್ಚರಿಕೆ ಶೀರ್ಷಿಕೆ *',
  'Festival / Driver *': 'ಹಬ್ಬ / ಕಾರಣ *',
  'Expected Spike (%)': 'ನಿರೀಕ್ಷಿತ ಏರಿಕೆ (%)',
  'Farmer Recommendation *': 'ರೈತರಿಗೆ ಸಲಹೆ *',
  'Sign In for Role Actions': 'ಕಾರ್ಯಗಳಿಗಾಗಿ ಲಾಗಿನ್ ಆಗಿ',
  'Explore Fresh Produce': 'ತಾಜಾ ಉತ್ಪನ್ನಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
  'Today': 'ಇಂದು',
  'No orders yet.': 'ಇನ್ನೂ ಆರ್ಡರ್‌ಗಳಿಲ್ಲ.',
  'No listings yet': 'ಇನ್ನೂ ಯಾವುದೇ ಪಟ್ಟಿಗಳಿಲ್ಲ',
  'No agreements yet': 'ಇನ್ನೂ ಯಾವುದೇ ಒಪ್ಪಂದಗಳಿಲ್ಲ',

  // Sample Listings, Requirements, Pools & Alerts
  'Fresh GI-Tagged Shankarapura Mallige Buds': 'ತಾಜಾ ಜಿಐ-ಟ್ಯಾಗ್ ಶಂಕರಪುರ ಮಲ್ಲಿಗೆ ಮೊಗ್ಗುಗಳು',
  'Bright Orange & Yellow Festival Marigold': 'ಪ್ರಕಾಶಮಾನ ಕಿತ್ತಳೆ ಮತ್ತು ಹಳದಿ ಹಬ್ಬದ ಚೆಂಡು ಹೂವು',
  'Purple Dendrobium Cut Orchid Stems': 'ನೇರಳೆ ಡೆಂಡ್ರೋಬಿಯಂ ಆರ್ಕಿಡ್ ಕಾಂಡಗಳು',
  'Dew-Fresh Coastal Red & Pink Roses': 'ತಾಜಾ ಕರಾವಳಿ ಕೆಂಪು ಮತ್ತು ಗುಲಾಬಿ ಹೂವುಗಳು',
  'Kakada & Gundu Mallige Loose Buds': 'ಕಾಕಡ ಮತ್ತು ಗುಂಡು ಮಲ್ಲಿಗೆ ಮೊಗ್ಗುಗಳು',
  'Organic Krishna Tulsi & Lemongrass Bundles': 'ಸಾವಯವ ಕೃಷ್ಣ ತುಳಸಿ ಮತ್ತು ನಿಂಬೆಹುಲ್ಲು ಕಟ್ಟುಗಳು',
  'Shankarapura / Udupi Mandi': 'ಶಂಕರಪುರ / ಉಡುಪಿ ಮಂಡಿ',
  'Udupi / Mangaluru Wholesale': 'ಉಡುಪಿ / ಮಂಗಳೂರು ಸಗಟು',
  'Udupi Regional Hub': 'ಉಡುಪಿ ಪ್ರಾದೇಶಿಕ ಕೇಂದ್ರ',
  'Shirva / Kaup Market': 'ಶಿರ್ವ / ಕಾಪು ಮಾರುಕಟ್ಟೆ',
  'Mangaluru Export Desk': 'ಮಂಗಳೂರು ರಫ್ತು ಕೇಂದ್ರ',
  'Coastal Herbal Aggregation': 'ಕರಾವಳಿ ಔಷಧೀಯ ಸಸ್ಯ ಸಂಗ್ರಹ',
  'Weekly Export Air-Freight Lot — Udupi Mallige': 'ವಾರದ ರಫ್ತು ವಿಮಾನ-ಸಾಗಣೆ ಲಾಟ್ — ಉಡುಪಿ ಮಲ್ಲಿಗೆ',
  'Upcoming Wedding Season Marigold Supply': 'ಮುಂಬರುವ ಮದುವೆ ಋತುವಿನ ಚೆಂಡು ಹೂವು ಪೂರೈಕೆ',
  'Gundu Mallige & Kakada Overnight Dispatch': 'ಗುಂಡು ಮಲ್ಲಿಗೆ ಮತ್ತು ಕಾಕಡ ರಾತ್ರಿ ರವಾನೆ',
  'Udupi Jasmine Collective Bulk Order (Example)': 'ಉಡುಪಿ ಮಲ್ಲಿಗೆ ಸಾಮೂಹಿಕ ಸಗಟು ಆರ್ಡರ್ (ಉದಾಹರಣೆ)',
  'Gulf Export Air-Cargo Jasmine Consolidation': 'ಗಲ್ಫ್ ರಫ್ತು ಮಲ್ಲಿಗೆ ಸಂಗ್ರಹಣೆ',
  'Bengaluru Temple & Wedding Marigold Pool': 'ಬೆಂಗಳೂರು ದೇವಸ್ಥಾನ ಮತ್ತು ಮದುವೆ ಚೆಂಡು ಹೂವು ಸಂಗ್ರಹ',
  'Coastal Wedding Season Peak': 'ಕರಾವಳಿ ಮದುವೆ ಋತುವಿನ ಗರಿಷ್ಠ ಬೇಡಿಕೆ',
  'Gulf Weekend Air-Freight Surge': 'ಗಲ್ಫ್ ವಾರಾಂತ್ಯದ ರಫ್ತು ಬೇಡಿಕೆ ಏರಿಕೆ',
  'Hospitality & Decor Orchid Demand': 'ಆತಿಥ್ಯ ಮತ್ತು ಅಲಂಕಾರ ಆರ್ಕಿಡ್ ಬೇಡಿಕೆ',
  'Coastal Wedding Muhurthams': 'ಕರಾವಳಿ ಮದುವೆ ಮುಹೂರ್ತಗಳು',
  'Varalakshmi & Ganesh Chaturthi': 'ವರಲಕ್ಷ್ಮಿ ಮತ್ತು ಗಣೇಶ ಚತುರ್ಥಿ',
  'Navaratri / Dasara & Deepavali': 'ನವರಾತ್ರಿ / ದಸರಾ ಮತ್ತು ದೀಪಾವಳಿ',
  'Gulf Air-Freight Weekend Demand': 'ಗಲ್ಫ್ ವಾರಾಂತ್ಯದ ರಫ್ತು ಬೇಡಿಕೆ',
  'Bangalore Floral Distributors': 'ಬೆಂಗಳೂರು ಫ್ಲೋರಲ್ ಡಿಸ್ಟ್ರಿಬ್ಯೂಟರ್ಸ್',
  'Mumbai Wholesale Flowers': 'ಮುಂಬೈ ಹೋಲ್‌ಸೇಲ್ ಫ್ಲವರ್ಸ್',
  'Shankarapura Growers Association Hub': 'ಶಂಕರಪುರ ಬೆಳೆಗಾರರ ಸಂಘ ಕೇಂದ್ರ',
  'Katapady Cold-Room Collection Point': 'ಕಾಟಪಾಡಿ ಶೀತಲ ಸಂಗ್ರಹಣಾ ಕೇಂದ್ರ',
  'Shirva Farmers Market Shed': 'ಶಿರ್ವ ರೈತ ಮಾರುಕಟ್ಟೆ ಶೆಡ್',
  'No guaranteed buyback or fixed-price agreements': 'ಖಚಿತ ಮರುಖರೀದಿ ಅಥವಾ ನಿಗದಿತ ಬೆಲೆ ಒಪ್ಪಂದಗಳಿಲ್ಲ',
  'Daily price fluctuations controlled by intermediaries': 'ಮಧ್ಯವರ್ತಿಗಳ ನಿಯಂತ್ರಣದ ದೈನಂದಿನ ಬೆಲೆ ಏರಿಳಿತ',
  'Lack of direct access to wholesalers & exporters': 'ಸಗಟು ವ್ಯಾಪಾರಿಗಳು ಮತ್ತು ರಫ್ತುದಾರರ ನೇರ ಸಂಪರ್ಕದ ಕೊರತೆ',
  'Highly perishable flowers sold within hours': 'ಕೆಲವೇ ಗಂಟೆಗಳಲ್ಲಿ ಮಾರಾಟ ಮಾಡಬೇಕಾದ ಬೇಗ ಹಾಳಾಗುವ ಹೂವುಗಳು',
  'No demand forecasting or price visibility': 'ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ ಅಥವಾ ಬೆಲೆ ಸ್ಪಷ್ಟತೆಯ ಕೊರತೆ',
  'Fragmented production among small farmers': 'ಸಣ್ಣ ರೈತರಲ್ಲಿ ಚದುರಿದ ಉತ್ಪಾದನೆ',
  'Unsold produce causing financial losses': 'ಮಾರಾಟವಾಗದ ಉತ್ಪನ್ನದಿಂದ ಆರ್ಥಿಕ ನಷ್ಟ',
  'Digital fixed-price & minimum-price buyback agreements prior to harvest.': 'ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಡಿಜಿಟಲ್ ನಿಗದಿತ ಮತ್ತು ಕನಿಷ್ಠ ಬೆಲೆ ಮರುಖರೀದಿ ಒಪ್ಪಂದಗಳು.',
  'Transparent daily indicative & admin-verified market price dashboard.': 'ಪಾರದರ್ಶಕ ದೈನಂದಿನ ಸೂಚಕ ಮತ್ತು ಆಡ್ಮಿನ್-ಪರಿಶೀಲಿತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್.',
  'Centralized marketplace linking directly to Mangalore, Bengaluru, Mumbai & Gulf buyers.': 'ಮಂಗಳೂರು, ಬೆಂಗಳೂರು, ಮುಂಬೈ ಮತ್ತು ಗಲ್ಫ್ ಖರೀದಿದಾರರೊಂದಿಗೆ ನೇರ ಸಂಪರ್ಕ ಕಲ್ಪಿಸುವ ಕೇಂದ್ರೀಕೃತ ಮಾರುಕಟ್ಟೆ.',
  'Pre-committed harvest matching & Ready-for-Pickup tracking workflow.': 'ಪೂರ್ವ-ನಿರ್ಧರಿತ ಕೊಯ್ಲು ಹೊಂದಾಣಿಕೆ ಮತ್ತು ಸಂಗ್ರಹ-ಸಿದ್ಧ ಟ್ರ್ಯಾಕಿಂಗ್ ವ್ಯವಸ್ಥೆ.',
  'Festival, wedding & seasonal demand insights dashboard.': 'ಹಬ್ಬ, ಮದುವೆ ಮತ್ತು ಋತುಮಾನದ ಬೇಡಿಕೆ ಮಾಹಿತಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್.',
  'Cooperative Aggregation module pooling small lots into 100+ kg bulk orders.': 'ಸಣ್ಣ ಉತ್ಪನ್ನಗಳನ್ನು 100+ ಕೆಜಿ ಸಗಟು ಆರ್ಡರ್‌ಗಳಾಗಿ ಒಗ್ಗೂಡಿಸುವ ಸಹಕಾರಿ ಸಂಗ್ರಹಣೆ.',
  'Advance demand visibility reduces distress selling and unsold waste.': 'ಮುಂಗಡ ಬೇಡಿಕೆ ಮಾಹಿತಿಯು ಕಡಿಮೆ ಬೆಲೆಗೆ ಮಾರಾಟ ಮತ್ತು ವ್ಯರ್ಥವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
  'Sign in with a Farmer demo account (e.g., Ravi Kumar – Shankarapura or Lakshmi – Shirva) to manage listings, requests and earnings.':
    'ಪಟ್ಟಿಗಳು, ವಿನಂತಿಗಳು ಮತ್ತು ಆದಾಯ ನಿರ್ವಹಿಸಲು ರೈತ ಡೆಮೊ ಖಾತೆಯಿಂದ ಲಾಗಿನ್ ಆಗಿ.',
  'Sign in with a Buyer demo account (e.g., Mangalore Flower Traders or Gulf Floral Exports) to manage orders and buyback contracts.':
    'ಆರ್ಡರ್‌ಗಳು ಮತ್ತು ಮರುಖರೀದಿ ಒಪ್ಪಂದಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಖರೀದಿದಾರ ಡೆಮೊ ಖಾತೆಯಿಂದ ಲಾಗಿನ್ ಆಗಿ.',
  'Sign in as Udupi Mallige Growers Association (Demo Admin) to verify farmers, approve listings, publish daily prices, and view analytics.':
    'ರೈತರ ಪರಿಶೀಲನೆ, ಪಟ್ಟಿಗಳ ಅನುಮೋದನೆ ಮತ್ತು ಬೆಲೆ ಪ್ರಕಟಣೆಗೆ ಆಡ್ಮಿನ್ ಡೆಮೊ ಖಾತೆಯಿಂದ ಲಾಗಿನ್ ಆಗಿ.',
  'All prices below are illustrative sample figures for SIP demonstration. Rows marked Verified have been confirmed by the demo Udupi Mallige Growers Association admin inside this app; all others are indicative.':
    'ಕೆಳಗಿನ ಎಲ್ಲಾ ಬೆಲೆಗಳು ಎಸ್‌ಐಪಿ ಡೆಮೊಗೆ ಮಾದರಿ ಅಂಕಿಅಂಶಗಳಾಗಿವೆ. ಪರಿಶೀಲಿತ ಎಂದು ಗುರುತಿಸಿದವುಗಳನ್ನು ಆಡ್ಮಿನ್ ದೃಢೀಕರಿಸಿದ್ದಾರೆ; ಉಳಿದವು ಸೂಚಕವಾಗಿವೆ.',
  'These digital agreement summaries demonstrate the end-to-end buyback workflow for the SIP prototype. They are not legally enforceable contracts and do not perform real payment settlement.':
    'ಈ ಡಿಜಿಟಲ್ ಒಪ್ಪಂದ ಸಾರಾಂಶಗಳು ಎಸ್‌ಐಪಿ ಮಾದರಿಯ ಪ್ರದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ. ಇವು ಕಾನೂನುಬದ್ಧ ಒಪ್ಪಂದಗಳಲ್ಲ ಮತ್ತು ನಿಜವಾದ ಪಾವತಿ ನಡೆಸುವುದಿಲ್ಲ.',
  'All demand indices, percentage spikes, and seasonal curves are sample prototype forecasts based on typical coastal Karnataka floriculture patterns — not live ML predictions.':
    'ಎಲ್ಲಾ ಬೇಡಿಕೆ ಸೂಚ್ಯಂಕಗಳು ಮತ್ತು ಋತುಮಾನದ ರೇಖೆಗಳು ಕರಾವಳಿ ಕರ್ನಾಟಕದ ಪುಷ್ಪಕೃಷಿ ಮಾದರಿಯ ಆಧಾರದ ಮೇಲಿನ ಮಾದರಿ ಮುನ್ಸೂಚನೆಗಳಾಗಿವೆ.',
};

// Regex-based dynamic replacements (for counts, names, prices, dates)
const PATTERNS: Array<[RegExp, string]> = [
  [/^Welcome,\s*(.+)$/, 'ಸ್ವಾಗತ, $1'],
  [/^Showing (\d+) sample farm listing(s?) directly from local growers\.$/, 'ಸ್ಥಳೀಯ ಬೆಳೆಗಾರರಿಂದ ನೇರವಾಗಿ $1 ಮಾದರಿ ಉತ್ಪನ್ನಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.'],
  [/^My Product Listings \((\d+)\)$/, 'ನನ್ನ ಉತ್ಪನ್ನ ಪಟ್ಟಿಗಳು ($1)'],
  [/^My Bulk Buyback Requirements \((\d+)\)$/, 'ನನ್ನ ಸಗಟು ಮರುಖರೀದಿ ಬೇಡಿಕೆಗಳು ($1)'],
  [/^Incoming Purchase Requests \((\d+)\)$/, 'ಬಂದಿರುವ ಖರೀದಿ ವಿನಂತಿಗಳು ($1)'],
  [/^Open Requirements \((\d+)\)$/, 'ತೆರೆದ ಬೇಡಿಕೆಗಳು ($1)'],
  [/^Agreements Summary \((\d+)\)$/, 'ಒಪ್ಪಂದಗಳ ಸಾರಾಂಶ ($1)'],
  [/^Contributing Farmers \((\d+)\)$/, 'ಕೊಡುಗೆ ನೀಡುತ್ತಿರುವ ರೈತರು ($1)'],
  [/^Users \((\d+)\)$/, 'ಬಳಕೆದಾರರು ($1)'],
  [/^Listings \((\d+)\)$/, 'ಪಟ್ಟಿಗಳು ($1)'],
  [/^Orders \((\d+)\)$/, 'ಆರ್ಡರ್‌ಗಳು ($1)'],
  [/^(\d+) kg collected$/, '$1 ಕೆಜಿ ಸಂಗ್ರಹ'],
  [/^(\d+) kg goal \((\d+)%\)$/, '$1 ಕೆಜಿ ಗುರಿ ($2%)'],
  [/^(\d+)% share$/, '$1% ಪಾಲು'],
  [/^(\d+) kg$/, '$1 ಕೆಜಿ'],
  [/^(\d+) verified$/, '$1 ಪರಿಶೀಲಿತ'],
  [/^(\d+) total orders$/, '$1 ಒಟ್ಟು ಆರ್ಡರ್‌ಗಳು'],
  [/^Demand:\s*(.+)$/, 'ಬೇಡಿಕೆ: $1'],
  [/^Prev:\s*(.+)$/, 'ಹಿಂದಿನ: $1'],
  [/^Due\s+(.+)$/, 'ಕೊನೆ ದಿನಾಂಕ $1'],
  [/^Pool value:\s*$/, 'ಸಂಗ್ರಹ ಮೌಲ್ಯ: '],
  [/^Contact:\s*(.+)$/, 'ಸಂಪರ್ಕ: $1'],
  [/^(\d+) yrs experience$/, '$1 ವರ್ಷಗಳ ಅನುಭವ'],
  [/^(\d+)\+(\s*expected)$/, '+$1% ನಿರೀಕ್ಷಿತ'],
  [/^~(\d+) hrs$/, '~$1 ಗಂಟೆಗಳು'],
  [/^Viewing orders for (.+)\.$/, '$1 ಗಾಗಿ ಆರ್ಡರ್‌ಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.'],
  [/^\+ Add Listing$/, '+ ಪಟ್ಟಿ ಸೇರಿಸಿ'],
  [/^\+ Publish New Requirement$/, '+ ಹೊಸ ಬೇಡಿಕೆ ಪ್ರಕಟಿಸಿ'],
];

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'TEXTAREA']);

const originalTextNodes = new WeakMap<Text, string>();
const originalAttrs = new WeakMap<Element, Map<string, string>>();

function translateString(raw: string): string {
  const lead = raw.match(/^\s*/)?.[0] ?? '';
  const trail = raw.match(/\s*$/)?.[0] ?? '';
  const core = raw.trim();
  if (!core) return raw;

  // 1. Exact lookup
  if (EXACT[core]) {
    return `${lead}${EXACT[core]}${trail}`;
  }

  // 2. Dynamic regex patterns
  for (const [re, repl] of PATTERNS) {
    if (re.test(core)) {
      const out = core.replace(re, repl);
      return `${lead}${out}${trail}`;
    }
  }

  return raw;
}

function processTextNode(node: Text, lang: Language) {
  const parent = node.parentElement;
  if (!parent || SKIP_TAGS.has(parent.tagName) || parent.closest('[data-no-translate]')) return;

  if (lang === 'kn') {
    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue ?? '');
    }
    const orig = originalTextNodes.get(node) ?? '';
    const next = translateString(orig);
    if (node.nodeValue !== next) {
      node.nodeValue = next;
    }
  } else {
    const orig = originalTextNodes.get(node);
    if (orig !== undefined && node.nodeValue !== orig) {
      node.nodeValue = orig;
    }
  }
}

function processElementAttrs(el: Element, lang: Language) {
  if (SKIP_TAGS.has(el.tagName) || el.closest('[data-no-translate]')) return;
  const attrNames = ['placeholder', 'title', 'aria-label'];
  for (const name of attrNames) {
    const val = el.getAttribute(name);
    if (val === null) continue;

    let map = originalAttrs.get(el);
    if (!map) {
      map = new Map();
      originalAttrs.set(el, map);
    }

    if (lang === 'kn') {
      if (!map.has(name)) map.set(name, val);
      const orig = map.get(name)!;
      const next = translateString(orig);
      if (val !== next) el.setAttribute(name, next);
    } else {
      const orig = map.get(name);
      if (orig !== undefined && val !== orig) {
        el.setAttribute(name, orig);
      }
    }
  }
}

export function applyLanguageToDOM(lang: Language) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node: Node | null;
  while ((node = walker.nextNode())) {
    processTextNode(node as Text, lang);
  }

  document.querySelectorAll('[placeholder],[title],[aria-label]').forEach((el) => {
    processElementAttrs(el, lang);
  });
}

export function startLanguageObserver(lang: Language): () => void {
  if (typeof document === 'undefined') return () => {};

  let busy = false;
  const run = () => {
    if (busy) return;
    busy = true;
    applyLanguageToDOM(lang);
    busy = false;
  };

  run();

  if (lang === 'en') {
    return () => {};
  }

  const observer = new MutationObserver(() => {
    run();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: false,
  });

  return () => observer.disconnect();
}
