import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle.jsx";
import Footer from "./components/Footer/Footer.jsx";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress.jsx";
import BackToTop from "./components/BackToTop/BackToTop.jsx";
import WhatsAppButton from "./components/WhatsAppButton/WhatsAppButton.jsx";
import FloatingActions from "./components/FloatingActions/FloatingActions.jsx";
import ScrollManager from "./components/ScrollManager/ScrollManager.jsx";
import PortfolioPage from "./pages/PortfolioPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import PricelistPage from "./pages/PricelistPage.jsx";

// Tiga halaman: portofolio (/), proyek (/proyek), dan jasa & harga (/pricelist).
function App() {
  const location = useLocation();
  return (
    <>
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      {/* key=pathname: tiap pindah halaman, konten masuk dengan animasi halus */}
      <main key={location.pathname} className="page-transition">
        <Routes location={location}>
          <Route path="/" element={<PortfolioPage />} />
          <Route path="/proyek" element={<ProjectsPage />} />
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
