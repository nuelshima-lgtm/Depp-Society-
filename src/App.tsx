import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { SiteLayout } from './components/SiteLayout';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  GalleryPage,
  NewsPage,
  PolicyPage,
  ProjectsPage,
  UpcomingEventsPage,
} from './pages/EditorialPages';
import {
  ArtCollectionPage,
  HollywoodVampiresPage,
  JewelleryPage,
  MerchandiseStorePage,
  ThreeHeartsRumPage,
} from './pages/StorePages';
import {
  FanClubPage,
  FanRegistrationPage,
  MembershipPage,
} from './pages/FanClubPages';
import {
  MeetAndGreetPage,
  SeasonalCampaignsPage,
  SpecialEventsPage,
} from './pages/BookingPages';
import {
  CartAndCheckoutPage,
  ContactPage,
  CustomerSupportPage,
  MyOrdersPage,
} from './pages/CartOrdersSupportPages';

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B0B0D] text-[#F5EFE6] flex items-center justify-center p-6">
          <div className="max-w-lg border border-[#C6A45C]/40 bg-[#121216] p-8 space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A45C]">Notice</p>
            <h1 className="font-serif text-3xl">Unable to Complete Request</h1>
            <p className="text-sm text-[#C8C0B4]">
              An authorization or connection error interrupted this action. Please ensure you are signed in with a verified account and try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-[#C6A45C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B0B0D]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AppErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <SiteLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/fan-club" element={<FanClubPage />} />
              <Route path="/membership" element={<MembershipPage />} />
              <Route path="/fan-registration" element={<FanRegistrationPage />} />
              <Route path="/meet-and-greet" element={<MeetAndGreetPage />} />
              <Route path="/special-events" element={<SpecialEventsPage />} />
              <Route path="/campaigns" element={<SeasonalCampaignsPage />} />
              <Route path="/store" element={<MerchandiseStorePage />} />
              <Route path="/three-hearts-rum" element={<ThreeHeartsRumPage />} />
              <Route path="/hollywood-vampires" element={<HollywoodVampiresPage />} />
              <Route path="/jewellery" element={<JewelleryPage />} />
              <Route path="/art-collection" element={<ArtCollectionPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/upcoming-events" element={<UpcomingEventsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/support" element={<CustomerSupportPage />} />
              <Route path="/cart" element={<CartAndCheckoutPage />} />
              <Route path="/orders" element={<MyOrdersPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/policy/:slug" element={<PolicyPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </SiteLayout>
        </BrowserRouter>
      </AppProvider>
    </AppErrorBoundary>
  );
}
