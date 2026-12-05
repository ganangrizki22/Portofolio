import useFetch from "../../hooks/useFetch.js";
import useActiveSection from "../../hooks/useActiveSection.js";
import { getProfile } from "../../services/api.js";

const navLinks = [
  { href: "#about", label: "Tentang", icon: "bi-person-fill" },
  { href: "#experience", label: "Pengalaman", icon: "bi-briefcase-fill" },
  { href: "#testimonials", label: "Testimoni", icon: "bi-chat-quote-fill" },
  { href: "#skills", label: "Skill", icon: "bi-tools" },
  { href: "#projects", label: "Proyek", icon: "bi-kanban-fill" },
  { href: "#contact", label: "Kontak", icon: "bi-envelope-fill" },
];

const sectionIds = navLinks.map((link) => link.href.slice(1));

// Bootstrap memanggil preventDefault() pada <a data-bs-dismiss>, sehingga
// tautan "#section" di dalam offcanvas tidak pernah melompat ke tujuannya
// (dan panel kadang tidak menutup). Jadi penutupan dan scroll ditangani
// manual: tutup panel dulu, lalu scroll setelah panel benar-benar tertutup
// (saat itu kunci scroll body dari offcanvas sudah dilepas).
function goToSection(event, href) {
  event.preventDefault();
  const panel = document.getElementById("mainNav");
  const scrollToTarget = () => {
    document.querySelector(href)?.scrollIntoView();
    window.history.replaceState(null, "", href);
  };

  // Tutup lewat tombol "Tutup" bawaan panel (ditangani Bootstrap dari
  // bootstrap.bundle di main.jsx). Sengaja tidak memakai `import { Offcanvas }`
  // karena itu salinan modul terpisah dengan registri instance sendiri.
  const closeButton = panel?.querySelector('[data-bs-dismiss="offcanvas"]');
  if (!closeButton || !panel.classList.contains("show")) {
    scrollToTarget();
    return;
  }
  panel.addEventListener("hidden.bs.offcanvas", scrollToTarget, { once: true });
  closeButton.click();
}

function Navbar() {
  const { data: profile } = useFetch(getProfile, []);
  const activeId = useActiveSection(sectionIds);

  return (
    <>
      <header className="app-navbar fixed-top py-3">
        <div className="container d-flex align-items-center justify-content-between">
          <a className="navbar-brand d-flex align-items-center" href="#hero">
            {profile?.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.name || "Portofolio"}
                className="navbar-avatar rounded-circle object-fit-cover border border-2"
              />
            ) : (
              <span className="fw-bold">{profile?.name || "Portofolio"}</span>
            )}
          </a>

          <ul className="app-navbar-links d-none d-xl-flex align-items-center gap-4 list-unstyled mb-0">
            {navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`position-relative d-flex align-items-center text-decoration-none fw-medium${isActive ? " active" : ""}`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <i className={`bi ${link.icon} me-2`}></i>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            className="navbar-menu-toggle d-xl-none d-flex align-items-center justify-content-center rounded-circle border-0 fs-4"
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
            {navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => goToSection(e, link.href)}
                    className={`d-flex align-items-center py-3 text-decoration-none fw-medium border-bottom${isActive ? " active" : ""}`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    <i className={`bi ${link.icon} me-2`}></i>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}

export default Navbar;
