import { useCallback, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import InquiryModal from "./components/InquiryModal.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import { useSiteEffects } from "./hooks/useSiteEffects.js";
import BusinessPage from "./pages/BusinessPage.jsx";
import EnglishPage from "./pages/EnglishPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import LifeInUSPage from "./pages/LifeInUSPage.jsx";

export default function App() {
  const { pathname, hash } = useLocation();
  const [modalConfig, setModalConfig] = useState(null);

  const openModal = useCallback((config) => setModalConfig(config), []);
  const closeModal = useCallback(() => setModalConfig(null), []);

  useEffect(() => {
    setModalConfig(null);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  useSiteEffects(pathname);

  const isHome = pathname === "/";

  return (
    <>
      <ScrollProgress />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/english"
            element={<EnglishPage onOpenModal={openModal} />}
          />
          <Route
            path="/life-in-the-us"
            element={<LifeInUSPage onOpenModal={openModal} />}
          />
          <Route
            path="/business"
            element={<BusinessPage onOpenModal={openModal} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer isHome={isHome} />

      <InquiryModal config={modalConfig} onClose={closeModal} />
    </>
  );
}
