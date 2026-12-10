import Pricelist from "../components/Pricelist/Pricelist.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

// Halaman jasa pembuatan website (/pricelist).
function PricelistPage() {
  usePageTitle("Jasa & Harga Pembuatan Website — Ganang Rizki Haryadi", "/pricelist");
  return <Pricelist />;
}

export default PricelistPage;
