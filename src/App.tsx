import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnalyticsLoader } from "@/components/analytics/AnalyticsLoader";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AboutPage } from "@/pages/AboutPage";
import { BundlePage } from "@/pages/BundlePage";
import { CheckoutSuccessPage } from "@/pages/CheckoutSuccessPage";
import { DownloadPage } from "@/pages/DownloadPage";
import { HomePage } from "@/pages/HomePage";
import { LicensePage } from "@/pages/LicensePage";
import { NotifyMePage } from "@/pages/NotifyMePage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { RefundPage } from "@/pages/RefundPage";
import { SeriesPage } from "@/pages/SeriesPage";
import { TermsPage } from "@/pages/TermsPage";
import { TitlePage } from "@/pages/TitlePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter>
        <ErrorBoundary>
          <AnalyticsLoader />
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/series/:seriesSlug" element={<SeriesPage />} />
            <Route path="/titles/:titleSlug" element={<TitlePage />} />
            <Route path="/bundles/:bundleSlug" element={<BundlePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/refund" element={<RefundPage />} />
            <Route path="/license" element={<LicensePage />} />
            <Route path="/notify/:titleSlug" element={<NotifyMePage />} />
            <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
            <Route path="/download" element={<DownloadPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Footer />
          <CookieConsent />
        </ErrorBoundary>
        <Sonner />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
