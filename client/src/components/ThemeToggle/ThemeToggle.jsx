import { useEffect, useState } from "react";

const STORAGE_KEY = "portfolio-theme";

// Urutan menentukan tema:
//   1. pilihan manual pengunjung (disimpan di localStorage saat tombol diklik)
//   2. tema sistem/browser (prefers-color-scheme: light / dark)
//   3. kalau sistem tidak memberi preferensi apa pun -> gelap
function getStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch (err) {
    // localStorage tidak bisa diakses (mode privat, dll.) -- lanjut ke sistem.
  }
  return null;
}

function getSystemTheme() {
  if (window.matchMedia?.("(prefers-color-scheme: light)").matches) return "light";
  return "dark";
}

function ThemeToggle() {
  const [manualTheme, setManualTheme] = useState(getStoredTheme);
  const [systemTheme, setSystemTheme] = useState(getSystemTheme);
  const theme = manualTheme ?? systemTheme;

  // Selama pengunjung belum memilih manual, ikuti perubahan tema sistem.
  useEffect(() => {
    const query = window.matchMedia?.("(prefers-color-scheme: light)");
    if (!query) return undefined;
    const onChange = () => setSystemTheme(getSystemTheme());
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setManualTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (err) {
      // abaikan jika localStorage tidak bisa diakses
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="floating-btn theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? "Aktifkan tema terang" : "Aktifkan tema gelap"}
      title={isDark ? "Tema terang" : "Tema gelap"}
    >
      <i className={`bi ${isDark ? "bi-sun-fill" : "bi-moon-stars-fill"}`}></i>
    </button>
  );
}

export default ThemeToggle;
