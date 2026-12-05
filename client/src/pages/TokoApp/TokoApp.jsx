import { useEffect, useMemo, useState } from "react";
import useFetch from "../../hooks/useFetch.js";
import { getStoreProducts } from "../../services/api.js";
import ThemeToggle from "../../components/ThemeToggle/ThemeToggle.jsx";
import FloatingActions from "../../components/FloatingActions/FloatingActions.jsx";

const CART_STORAGE_KEY = "portfolio-toko-cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    return [];
  }
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

function TokoApp() {
  const { data: products, loading, error } = useFetch(getStoreProducts, []);
  const [category, setCategory] = useState("Semua");
  const [cart, setCart] = useState(loadCart);
  const [checkoutMessage, setCheckoutMessage] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      // localStorage tidak bisa diakses -- abaikan, keranjang cukup hidup di memori.
    }
  }, [cart]);

  const categories = useMemo(() => {
    if (!products) return ["Semua"];
    const unique = [...new Set(products.map((p) => p.category))];
    return ["Semua", ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (category === "Semua") return products;
    return products.filter((p) => p.category === category);
  }, [products, category]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
        },
      ];
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setCheckoutMessage(
      `Pesanan berhasil dibuat! Total ${formatRupiah(cartTotal)} untuk ${cartCount} barang. (Ini demo, belum ada pembayaran sungguhan.)`
    );
    setCart([]);
  };

  return (
    <div className="demo-page min-vh-100 py-5">
      <div className="container">
        <header className="mb-4">
          <a href="/#projects" className="demo-back-link d-inline-flex align-items-center text-decoration-none text-body-secondary fw-medium small mb-4">
            <i className="bi bi-arrow-left me-2"></i>
            Kembali ke Portofolio
          </a>

          <div className="d-flex flex-column flex-sm-row flex-wrap align-items-sm-start justify-content-between gap-3">
            <div>
              <h1 className="demo-title mb-2">Toko Online Sederhana</h1>
              <p className="toko-subtitle text-body-secondary">
                Katalog produk dengan keranjang belanja sisi klien, data
                produk diambil dari API Node.js/Express.
              </p>
            </div>

            <button
              type="button"
              className="btn btn-primary flex-shrink-0 d-inline-flex align-items-center justify-content-center"
              data-bs-toggle="offcanvas"
              data-bs-target="#cartOffcanvas"
              aria-controls="cartOffcanvas"
            >
              <i className="bi bi-cart3 me-2"></i>
              Keranjang
              {cartCount > 0 && (
                <span className="badge toko-cart-badge ms-2">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {checkoutMessage && (
          <div className="toko-checkout-alert d-flex align-items-center px-3 py-3 rounded-3 mb-4 small" role="status">
            <i className="bi bi-check-circle-fill me-2"></i>
            {checkoutMessage}
          </div>
        )}

        <div className="d-flex flex-wrap gap-2 mb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill${
                category === cat ? " active" : ""
              }`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && <p>Memuat produk...</p>}
        {error && (
          <p className="text-danger">
            Gagal memuat produk. Pastikan server backend sedang berjalan.
          </p>
        )}

        {!loading && !error && (
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-4">
            {filteredProducts.map((product) => (
              <div className="col" key={product.id}>
              <div className="toko-product-card d-flex flex-column h-100 p-4 rounded-4">
                <div className="toko-product-icon d-flex align-items-center justify-content-center rounded-3 mb-3 fs-3">
                  <i className={`bi ${product.icon}`}></i>
                </div>
                <span className="badge soft-badge text-body-secondary align-self-start mb-2">
                  {product.category}
                </span>
                <h3 className="h6 fw-bold mb-2">{product.name}</h3>
                <p className="small text-body-secondary flex-grow-1 mb-3">{product.description}</p>
                <div className="d-flex align-items-center justify-content-between gap-2">
                  <span className="fw-bold">
                    {formatRupiah(product.price)}
                  </span>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => addToCart(product)}
                  >
                    <i className="bi bi-plus-lg me-1"></i>
                    Keranjang
                  </button>
                </div>
                </div>
              </div>
            ))}

            {filteredProducts.length === 0 && (
              <p className="col-12 text-center text-body-secondary py-5">Tidak ada produk pada kategori ini.</p>
            )}
          </div>
        )}
      </div>

      {/* Panel keranjang belanja */}
      <div
        className="offcanvas offcanvas-end toko-cart-offcanvas"
        tabIndex="-1"
        id="cartOffcanvas"
        aria-labelledby="cartOffcanvasLabel"
      >
        <div className="offcanvas-header">
          <span className="offcanvas-title fw-bold fs-5" id="cartOffcanvasLabel">
            Keranjang Belanja
          </span>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Tutup"
          ></button>
        </div>
        <div className="offcanvas-body d-flex flex-column">
          {cart.length === 0 ? (
            <p className="text-center text-body-secondary py-5">Keranjang kamu masih kosong.</p>
          ) : (
            <ul className="d-flex flex-column gap-2 mb-3 list-unstyled flex-grow-1">
              {cart.map((item) => (
                <li className="toko-cart-item d-flex align-items-center gap-2 p-2 rounded-3" key={item.id}>
                  <div className="toko-cart-item-info d-flex flex-column flex-grow-1">
                    <span className="fw-semibold small text-break">{item.name}</span>
                    <span className="small text-body-secondary">
                      {formatRupiah(item.price)}
                    </span>
                  </div>
                  <div className="toko-cart-item-qty d-flex align-items-center gap-1 flex-shrink-0">
                    <button
                      type="button"
                      className="d-flex align-items-center justify-content-center rounded-circle bg-transparent border"
                      onClick={() => changeQty(item.id, -1)}
                      aria-label={`Kurangi ${item.name}`}
                    >
                      <i className="bi bi-dash"></i>
                    </button>
                    <span className="text-center small">{item.qty}</span>
                    <button
                      type="button"
                      className="d-flex align-items-center justify-content-center rounded-circle bg-transparent border"
                      onClick={() => changeQty(item.id, 1)}
                      aria-label={`Tambah ${item.name}`}
                    >
                      <i className="bi bi-plus"></i>
                    </button>
                  </div>
                  <button
                    type="button"
                    className="icon-btn flex-shrink-0 d-flex align-items-center justify-content-center border-0 rounded-circle bg-transparent text-body-secondary"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Hapus ${item.name}`}
                  >
                    <i className="bi bi-trash3"></i>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="d-flex align-items-center justify-content-between py-3 border-top mb-3">
            <span>Total</span>
            <strong>{formatRupiah(cartTotal)}</strong>
          </div>

          <button
            type="button"
            className="btn btn-primary w-100"
            disabled={cart.length === 0}
            data-bs-dismiss="offcanvas"
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      </div>

      <FloatingActions>
        <ThemeToggle />
      </FloatingActions>
    </div>
  );
}

export default TokoApp;
