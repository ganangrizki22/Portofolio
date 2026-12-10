import { useEffect } from "react";

const SITE = "https://ganangrizkiharyadi.my.id";

// Mengatur judul tab dan alamat kanonis (canonical + og:url) per halaman.
// `path` adalah alamat halaman, mis. "/" atau "/pricelist".
export default function usePageTitle(title, path = "/") {
  useEffect(() => {
    document.title = title;
    const url = `${SITE}${path}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", url);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", url);
  }, [title, path]);
}
