import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";
import { JourneyHub } from "./screens/JourneyHub";
import { BankSelector } from "./screens/BankSelector";
import { OnboardingForm } from "./screens/OnboardingForm";
import { ConfirmDetails } from "./screens/ConfirmDetails";
import { BiometricReg } from "./screens/BiometricReg";
import { VirtualAccount } from "./screens/VirtualAccount";
import { PaymentComplete } from "./screens/PaymentComplete";
import { Dashboard } from "./screens/Dashboard";
import { J2PhoneEntry } from "./screens/J2PhoneEntry";
import { J2PaymentReview } from "./screens/J2PaymentReview";
import { J2Processing } from "./screens/J2Processing";
import { J2Confirmation } from "./screens/J2Confirmation";
import { J3VerificationFailed } from "./screens/J3VerificationFailed";
import { J3WelcomeBack } from "./screens/J3WelcomeBack";
import { J3LinkBank } from "./screens/J3LinkBank";
import { J4SignIn } from "./screens/J4SignIn";
import { J4AddAccount } from "./screens/J4AddAccount";
import { J4VerifyAccount } from "./screens/J4VerifyAccount";
import { J4Transactions } from "./screens/J4Transactions";
import { J4AccountLinked } from "./screens/J4AccountLinked";
import { TransactionDetail } from "./screens/TransactionDetail";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <div className="shell">
        <Routes>
          <Route path="/" element={<JourneyHub />} />
          {/* Journey 1: Fresh Onboarding */}
          <Route path="/j1/bank-selector" element={<BankSelector />} />
          <Route path="/j1/onboarding" element={<OnboardingForm />} />
          <Route path="/j1/confirm" element={<ConfirmDetails />} />
          <Route path="/j1/biometric" element={<BiometricReg />} />
          <Route path="/j1/waiting" element={<VirtualAccount />} />
          <Route path="/j1/confirmation" element={<PaymentComplete />} />
          {/* Journey 2: Returning User (No PWA) */}
          <Route path="/j2/phone" element={<J2PhoneEntry />} />
          <Route path="/j2/biometric" element={<BiometricReg />} />
          <Route path="/j2/review" element={<J2PaymentReview />} />
          <Route path="/j2/processing" element={<J2Processing />} />
          <Route path="/j2/confirmation" element={<J2Confirmation />} />
          {/* Journey 3: Returning User (Incomplete) */}
          <Route path="/j3/failed" element={<J3VerificationFailed />} />
          <Route path="/j3/welcome" element={<J3WelcomeBack />} />
          <Route path="/j3/link-bank" element={<J3LinkBank />} />
          <Route path="/j3/biometric" element={<BiometricReg />} />
          <Route path="/j3/waiting" element={<VirtualAccount />} />
          <Route path="/j3/confirmation" element={<PaymentComplete />} />
          {/* Journey 4: Returning User (Full) */}
          <Route path="/j4/signin" element={<J4SignIn />} />
          <Route path="/j4/dashboard" element={<Dashboard />} />
          <Route path="/j4/add-account" element={<J4AddAccount />} />
          <Route path="/j4/verify" element={<J4VerifyAccount />} />
          <Route path="/j4/linked" element={<J4AccountLinked />} />
          <Route path="/j4/transactions" element={<J4Transactions />} />
          {/* Journey 4 (Hub): Returning User — Has PWA + Linked Account (payment flow) */}
          <Route path="/j4-pay/dashboard" element={<Dashboard />} />
          <Route path="/j4-pay/review" element={<J2PaymentReview />} />
          <Route path="/j4-pay/processing" element={<J2Processing />} />
          <Route path="/j4-pay/confirmation" element={<J2Confirmation />} />
          {/* Shared */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tx" element={<TransactionDetail />} />
        </Routes>
      </div>
    </HashRouter>
  </React.StrictMode>
);
