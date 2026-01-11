import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { AppLayout } from "./Layout/AppLayout";
import { AuthLayout } from "./Layout/AuthLayout";
const LoginPage = lazy(() => import("./Pages/LoginPage"));
const RegisterPage = lazy(() => import("./Pages/RegisterPage"));
const HomePage = lazy(() => import("./Pages/HomePage"));
const ServicePage = lazy(() => import("./Pages/ServicePage"));
const TopupPages = lazy(() => import("./Pages/TopupPages"));
const TransactionPage = lazy(() => import("./Pages/TransactionPage"));
const AkunPage = lazy(() => import("./Pages/AkunPage"));
const EditProfilPage = lazy(() => import("./Pages/EditProfilPage"));

const App = () => {
  return (
    <>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/service/:id" element={<ServicePage />} />
          <Route path="/topup" element={<TopupPages />} />
          <Route path="/transaction" element={<TransactionPage />} />
          <Route path="/akun" element={<AkunPage />} />
          <Route path="/edit-profile" element={<EditProfilPage />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
