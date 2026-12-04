import { useEffect, useState } from "react";

// Membaca tema aktif ("light" / "dark") dari atribut data-bs-theme di
// <html> (diatur ThemeToggle) dan ikut berubah saat tema diganti. Dipakai
// komponen yang warnanya harus diberikan lewat prop JS (bukan CSS
// variable), misalnya BorderGlow.
function readTheme() {
  return document.documentElement.getAttribute("data-bs-theme") === "light"
    ? "light"
    : "dark";
}

export default function useSiteTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-bs-theme"],
    });
    return () => observer.disconnect();
  }, []);

  return theme;
}
