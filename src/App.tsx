
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { 
  HomePage, 
  OnboardingPage, 
  LoginPage,
  SignupPage,
  ProductDetailPage,
  MedicationTrackerPage,
  ChatPage,
  SubscriptionPage,
  NotFound,
  FavoritesPage,
  HealthTipsPage,
  SearchPage,
  ScanPage,
  ProfilePage,
  PrescriptionsPage,
  CartPage
} from "./pages";

// Import traditional medicine pages
import TraditionalMedicinePage from "./pages/TraditionalMedicinePage";
import TraditionalRemedyDetailPage from "./pages/TraditionalRemedyDetailPage";

// Import placeholder components for new routes
import { AboutPage } from "./pages/AboutPage";
import { FaqPage } from "./pages/FaqPage";
import { SettingsPage } from "./pages/SettingsPage";
import HealthTipDetailPage from "./pages/HealthTipDetailPage";
import PrescriptionResultsPage from "./pages/PrescriptionResultsPage";
import PharmaciesPage from "./pages/PharmaciesPage";
import NotificationsPage from "./pages/NotificationsPage";
import ProfileEditPage from "./pages/ProfileEditPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/medication-tracker" element={<MedicationTrackerPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/subscription" element={<SubscriptionPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/health-tips" element={<HealthTipsPage />} />
          <Route path="/health-tips/:id" element={<HealthTipDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/scan" element={<ScanPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/edit" element={<ProfileEditPage />} />
          <Route path="/prescriptions" element={<PrescriptionsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/prescription-results" element={<PrescriptionResultsPage />} />
          <Route path="/pharmacies" element={<PharmaciesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          
          {/* Traditional Medicine Routes */}
          <Route path="/traditional-medicine" element={<TraditionalMedicinePage />} />
          <Route path="/traditional-medicine/:id" element={<TraditionalRemedyDetailPage />} />
          
          {/* Routes */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/payment-methods" element={<ProfilePage />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
