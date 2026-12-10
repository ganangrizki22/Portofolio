import Pricelist from "../components/Pricelist/Pricelist.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

// Halaman jasa pembuatan website (/pricelist).
function PricelistPage() {
  usePageTitle(
    "Jasa Pembuatan Website Mulai Rp1,5 Juta — Ganang Rizki Haryadi",
    "Jasa pembuatan website company profile, toko online, dan web app mulai Rp1.500.000. Biaya pembuatan sekali bayar, desain responsif, dikerjakan langsung oleh developer berpengalaman.",
    "/pricelist",
  );
  return <Pricelist />;
}

export default PricelistPage;
