import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Pindah halaman = mulai dari atas. Kalau URL punya hash (mis. /#projects),
// scroll ke elemen tujuannya setelah halaman selesai dirender.
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    let tries = 0;
    const timer = setInterval(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target || ++tries > 20) {
        clearInterval(timer);
        target?.scrollIntoView();
      }
    }, 50);
    return () => clearInterval(timer);
  }, [pathname, hash]);

  return null;
}

export default ScrollManager;
