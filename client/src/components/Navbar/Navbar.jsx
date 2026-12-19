import { Link, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import { initialProfile } from "../../data/initial.js";
import { getProfile } from "../../services/api.js";
import { waLink } from "../../data/contact.js";
import LazyImage from "../LazyImage/LazyImage.jsx";

// Tiga halaman: portofolio, proyek, dan jasa pembuatan website (pricelist).
const navLinks = [
  { to: "/", label: "Portfolio", icon: "bi-kanban-fill", end: true },
  { to: "/proyek", label: "Proyek & Demo", icon: "bi-folder2-open" },
  { to: "/pricelist", label: "Jasa & Harga", icon: "bi-tags-fill" },
];

const CONSULT_MESSAGE = "Halo Ganang, saya ingin berkonsultasi soal pembuatan website.";

// Tutup panel menu (offcanvas) lewat tombol "Tutup" bawaannya (ditangani
// Bootstrap dari bootstrap.bundle di main.jsx), lalu biarkan router yang
// berpindah halaman.
function closeMenu() {
  const panel = document.getElementById("mainNav");
  if (!panel?.classList.contains("show")) return;
  panel.querySelector('[data-bs-dismiss="offcanvas"]')?.click();
}

const linkClass = ({ isActive }) =>
  `position-relative d-flex align-items-center text-decoration-none fw-medium${isActive ? " active" : ""}`;

function Navbar() {
  const { data: profile, loading } = useFetch(getProfile, [], initialProfile);

  return (
    <>
      <header className="app-navbar">
        <div className="d-flex align-items-center justify-content-between gap-3">
          <Link className="navbar-brand d-flex align-items-center" to="/" aria-label="Ke halaman portfolio">
            {profile?.avatar ? (
              <LazyImage
                eager
                spinner
                src={profile.avatar}
                alt={profile.name || "Portofolio"}
                className="navbar-avatar rounded-circle object-fit-cover border border-2"
              />
            ) : loading ? (
              // Data profil belum datang: lingkaran berputar seukuran avatar,
              // bukan teks "Portofolio" yang lalu berganti jadi foto.
              <span
                className="navbar-avatar navbar-avatar-loading rounded-circle d-inline-flex align-items-center justify-content-center border border-2"
                role="status"
                aria-label="Memuat profil"
              >
                <span className="spinner-border spinner-border-sm" aria-hidden="true"></span>
              </span>
            ) : (
              <span className="fw-bold">{profile?.name || "Portofolio"}</span>
            )}
          </Link>

          <nav className="d-none d-lg-flex align-items-center gap-4 ms-auto" aria-label="Menu utama">
            <ul className="app-navbar-links d-flex align-items-center gap-4 list-unstyled mb-0">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end} className={linkClass}>
                    <i className={`bi ${link.icon} me-2`}></i>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <a
              className="cta-btn cta-btn-whatsapp"
              href={waLink(CONSULT_MESSAGE)}
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-whatsapp"></i>
              <span>Hubungi Saya</span>
              <i className="bi bi-arrow-right cta-btn-arrow"></i>
            </a>
          </nav>

          <button
            className="navbar-menu-toggle d-lg-none d-flex align-items-center justify-content-center rounded-circle border-0 fs-4"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-label="Buka menu"
          >
            <i className="bi bi-list"></i>
          </button>
        </div>
      </header>

      <div
        className="offcanvas offcanvas-end app-offcanvas"
        tabIndex="-1"
        id="mainNav"
        aria-labelledby="mainNavLabel"
      >
        <div className="offcanvas-header align-items-center gap-3 p-4 pb-3">
          <div className="d-flex align-items-center gap-3 flex-grow-1 overflow-hidden">
            {profile?.avatar && (
              <LazyImage
                eager
                spinner
                src={profile.avatar}
                alt=""
                className="app-offcanvas-avatar rounded-circle object-fit-cover flex-shrink-0"
              />
            )}
            <div className="overflow-hidden">
              <span className="offcanvas-title d-block fw-bold lh-sm text-truncate" id="mainNavLabel">
                {profile?.name || "Menu"}
              </span>
              <small className="app-offcanvas-subtitle">{profile?.title}</small>
            </div>
          </div>
          <button
            type="button"
            className="app-offcanvas-close d-flex align-items-center justify-content-center rounded-circle border-0 flex-shrink-0"
            data-bs-dismiss="offcanvas"
            aria-label="Tutup menu"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className="offcanvas-body d-flex flex-column px-4 pb-4 pt-2">
          <p className="app-offcanvas-label text-uppercase fw-semibold mb-2">Menu</p>
          <ul className="offcanvas-nav d-flex flex-column gap-2 list-unstyled mb-0">
            {navLinks.map((link, index) => (
              <li key={link.to} style={{ "--i": index }}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={closeMenu}
                  className="offcanvas-link d-flex align-items-center gap-3 text-decoration-none rounded-4 p-2 pe-3"
                >
                  <span className="offcanvas-link-icon d-flex align-items-center justify-content-center flex-shrink-0">
                    <i className={`bi ${link.icon}`}></i>
                  </span>
                  <span className="flex-grow-1 fw-semibold">{link.label}</span>
                  <i className="bi bi-chevron-right offcanvas-link-arrow"></i>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="offcanvas-footer mt-auto pt-4">
            <p className="app-offcanvas-note small mb-3">Punya ide website? Ceritakan, kita diskusikan gratis.</p>
            <a
              className="cta-btn cta-btn-whatsapp cta-btn-lg w-100 justify-content-center"
              href={waLink(CONSULT_MESSAGE)}
              target="_blank"
              rel="noreferrer"
            >
              <i className="bi bi-whatsapp"></i>
              <span>Hubungi Saya</span>
              <i className="bi bi-arrow-right cta-btn-arrow"></i>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
