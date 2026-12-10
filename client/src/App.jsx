import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle.jsx";
import Footer from "./components/Footer/Footer.jsx";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress.jsx";
import BackToTop from "./components/BackToTop/BackToTop.jsx";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton.jsx";
import FloatingActions from "./components/FloatingActions/FloatingActions.jsx";
import ScrollManager from "./components/ScrollManager/ScrollManager.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import PricelistPage from "./pages/PricelistPage.jsx";

// Dua halaman: portofolio (/) dan jasa & harga (/pricelist).
function App() {
  return (
    <>
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/pricelist" element={<PricelistPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions>
        <BackToTop />
        <WhatsAppButton />
        <ThemeToggle />
      </FloatingActions>
    </>
  );
}

export default App;
