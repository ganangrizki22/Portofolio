import { useEffect } from "react";

const SITE = "https://ganangrizkiharyadi.my.id";

function setMeta(selector, attr, value) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

// Mengatur judul tab, deskripsi, pratinjau link (Open Graph / Twitter), dan
// alamat kanonis per halaman. `path` adalah alamat halaman, mis. "/pricelist".
export default function usePageTitle(title, description, path = "/") {
  useEffect(() => {
    const url = `${SITE}${path}`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [title, description, path]);
}
