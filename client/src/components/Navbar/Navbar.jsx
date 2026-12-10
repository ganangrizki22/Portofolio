import { Link, NavLink } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import { getProfile } from "../../services/api.js";
import { waLink } from "../../data/contact.js";
import LazyImage from "../LazyImage/LazyImage.jsx";

// Dua halaman: portofolio dan jasa pembuatan website (pricelist).
const navLinks = [
  { to: "/", label: "Portfolio", icon: "bi-kanban-fill", end: true },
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
  const { data: profile } = useFetch(getProfile, []);

  return (
    <>
      <header className="app-navbar fixed-top py-3">
        <div className="container d-flex align-items-center justify-content-between gap-3">
          <Link className="navbar-brand d-flex align-items-center" to="/" aria-label="Ke halaman portfolio">
            {profile?.avatar ? (
              <LazyImage
                eager
                src={profile.avatar}
                alt={profile.name || "Portofolio"}
                className="navbar-avatar rounded-circle object-fit-cover border border-2"
              />
            ) : (
              <span className="fw-bold">{profile?.name || "Portofolio"}</span>
            )}
          </Link>

          <nav className="d-none d-md-flex align-items-center gap-4 ms-auto" aria-label="Menu utama">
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
            className="navbar-menu-toggle d-md-none d-flex align-items-center justify-content-center rounded-circle border-0 fs-4"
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
        <div className="offcanvas-header">
          <span className="offcanvas-title fw-bold fs-5" id="mainNavLabel">
            {profile?.name || "Menu"}
          </span>
          <button
            type="button"
            className="btn-close btn-close-white"
            data-bs-dismiss="offcanvas"
            aria-label="Tutup"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="offcanvas-nav d-flex flex-column gap-1 list-unstyled">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `d-flex align-items-center py-3 text-decoration-none fw-medium border-bottom${isActive ? " active" : ""}`
                  }
                >
                  <i className={`bi ${link.icon} me-2`}></i>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            className="cta-btn cta-btn-whatsapp cta-btn-lg w-100 justify-content-center mt-3"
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
    </>
  );
}

export default Navbar;
