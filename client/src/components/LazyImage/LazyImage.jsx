import { useEffect, useRef, useState } from "react";

// Animasi "Memuat gambar..." minimal tampil selama ini (ms), dihitung sejak
// gambar terlihat di layar -- supaya tidak berkedip sekilas saat gambar
// sudah ada di cache, dan tetap terbaca oleh pengunjung.
export const MIN_LOADING_MS = 500;

// <img> dengan lazy-load native + animasi "gambar sedang dimuat" (lihat
// _lazy-image.scss) sampai gambar benar-benar siap dirender: sudah selesai
// diunduh, sudah di-decode, dan animasi sudah tampil minimal MIN_LOADING_MS.
// Untuk gambar di atas lipatan layar (avatar hero, navbar) pakai prop
// `eager` agar tetap dimuat langsung. Gambar kecil (avatar) pakai prop
// `spinner` agar yang tampil lingkaran berputar, bukan ilustrasi + teks.
function LazyImage({ className = "", eager = false, spinner = false, onLoad, onError, ...props }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false); // sudah diunduh & di-decode
  const [loaded, setLoaded] = useState(false); // boleh ditampilkan
  // waktu gambar pertama kali terlihat di viewport (null = belum terlihat)
  const [visibleAt, setVisibleAt] = useState(() => (eager ? performance.now() : null));

  // Tandai kapan elemen pertama kali terlihat.
  useEffect(() => {
    if (visibleAt !== null || typeof IntersectionObserver === "undefined") {
      if (visibleAt === null) setVisibleAt(performance.now());
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisibleAt(performance.now());
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visibleAt]);

  // Sumber gambar berganti: mulai ulang. Gambar yang sudah ada di cache bisa
  // selesai sebelum React memasang onLoad, jadi cek langsung juga.
  useEffect(() => {
    setReady(false);
    setLoaded(false);
    setVisibleAt((v) => (v === null ? null : performance.now()));
    const img = ref.current;
    if (img && img.complete && img.naturalWidth > 0) markReady(img);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.src]);

  function markReady(img) {
    const done = () => setReady(true);
    (img.decode ? img.decode() : Promise.resolve()).then(done, done);
  }

  // Tampilkan gambar setelah siap DAN animasi sudah cukup lama terlihat.
  useEffect(() => {
    if (!ready || visibleAt === null) return undefined;
    const wait = Math.max(0, MIN_LOADING_MS - (performance.now() - visibleAt));
    const timer = setTimeout(() => setLoaded(true), wait);
    return () => clearTimeout(timer);
  }, [ready, visibleAt]);

  return (
    <img
      {...props}
      ref={ref}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`lazy-img${spinner ? " lazy-spinner" : ""}${loaded ? " is-loaded" : ""} ${className}`.trim()}
      onLoad={(e) => {
        markReady(e.currentTarget);
        onLoad?.(e);
      }}
      onError={(e) => {
        setReady(true); // gambar gagal: hentikan animasi agar tidak berputar terus
        onError?.(e);
      }}
    />
  );
}

export default LazyImage;
