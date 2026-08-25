import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MarketingLayout from "./components/MarketingLayout";
import DashboardLayout from "./components/DashboardLayout";

import Home from "./pages/Home";
import Marketplace from "./pages/Marketplace";
import OpportunityDetail from "./pages/OpportunityDetail";
import HowItWorks from "./pages/HowItWorks";
import Security from "./pages/Security";
import Pricing from "./pages/Pricing";
import RetidanWallet from "./pages/RetidanWallet";
import About from "./pages/About";
import Careers from "./pages/Careers";
import Press from "./pages/Press";
import HelpCenter from "./pages/HelpCenter";
import InvestorEducation from "./pages/InvestorEducation";
import Terms from "./pages/legal/Terms";
import Privacy from "./pages/legal/Privacy";
import RiskDisclosures from "./pages/legal/RiskDisclosures";
import FormADV from "./pages/legal/FormADV";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Overview from "./pages/dashboard/Overview";
import Investments from "./pages/dashboard/Investments";
import Distributions from "./pages/dashboard/Distributions";
import WalletPage from "./pages/dashboard/Wallet";
import Settings from "./pages/dashboard/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Marketing site */}
        <Route element={<MarketingLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/opportunities" element={<Marketplace />} />
          <Route path="/opportunities/:id" element={<OpportunityDetail />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/security" element={<Security />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/wallet" element={<RetidanWallet />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/press" element={<Press />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/investor-education" element={<InvestorEducation />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/risk-disclosures" element={<RiskDisclosures />} />
          <Route path="/form-adv" element={<FormADV />} />
        </Route>

        {/* Auth (no nav/footer chrome) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Authenticated app */}
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="investments" element={<Investments />} />
          <Route path="distributions" element={<Distributions />} />
          <Route path="wallet" element={<WalletPage />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
