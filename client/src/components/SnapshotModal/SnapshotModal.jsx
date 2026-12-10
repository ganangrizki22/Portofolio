import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import LazyImage, { MIN_LOADING_MS } from "../LazyImage/LazyImage.jsx";

// Galeri snapshot proyek yang butuh login (dashboard admin/kasir), jadi
// pengunjung tidak bisa membukanya langsung. Gambar disimpan di Cloudinary;
// `id` pada tiap snapshot adalah public_id-nya.
const CLOUD = "https://res.cloudinary.com/porcbjxm/image/upload/";
// `v` (nomor versi Cloudinary) memaksa browser/CDN mengambil gambar terbaru
// setiap kali gambar diganti. c_limit: jangan di-upscale melebihi ukuran asli.
const cdn = (snap, transform) => `${CLOUD}${transform}/${snap.v ? `v${snap.v}/` : ""}${snap.id}`;

const DEVICES = [
  { key: "all", label: "Semua", icon: "bi-grid-fill" },
  { key: "desktop", label: "Desktop", icon: "bi-display" },
  { key: "tablet", label: "Tablet", icon: "bi-tablet" },
  { key: "mobile", label: "Ponsel", icon: "bi-phone" },
];

function SnapshotModal({ project, onClose }) {
  const [device, setDevice] = useState("all");
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const closeRef = useRef(null);

  const available = useMemo(
    () => DEVICES.filter((d) => d.key === "all" || project.snapshots.some((s) => s.device === d.key)),
    [project]
  );
  const items = useMemo(
    () => (device === "all" ? project.snapshots : project.snapshots.filter((s) => s.device === device)),
    [project, device]
  );
  const current = items[index] ?? items[0];

  // Setiap pindah slide, animasi "Memuat gambar..." dimulai lagi dan tampil
  // minimal MIN_LOADING_MS sampai gambar selesai diunduh dan di-decode.
  const startedRef = useRef(0);
  const currentIdRef = useRef(null);
  useLayoutEffect(() => {
    startedRef.current = performance.now();
    currentIdRef.current = current?.id;
    setLoaded(false);
  }, [current?.id]);

  function handleMainLoad(event) {
    const id = current.id;
    const img = event.currentTarget;
    const finish = () => {
      const wait = Math.max(0, MIN_LOADING_MS - (performance.now() - startedRef.current));
      setTimeout(() => currentIdRef.current === id && setLoaded(true), wait);
    };
    (img.decode ? img.decode() : Promise.resolve()).then(finish, finish);
  }

  const go = useCallback(
    (step) => {
      setIndex((i) => (i + step + items.length) % items.length);
    },
    [items.length]
  );

  function pickDevice(key) {
    setDevice(key);
    setIndex(0);
  }

  // Kunci scroll halaman, fokus ke tombol tutup, dan kembalikan fokus saat tutup.
  useEffect(() => {
    const previous = document.activeElement;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = `${scrollbar}px`;
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Muat gambar berikutnya lebih awal agar pindah slide terasa instan.
  useEffect(() => {
    if (items.length < 2) return;
    const next = items[(index + 1) % items.length];
    new Image().src = cdn(next, "f_auto,q_auto,w_1600,c_limit");
  }, [items, index]);

  if (!current) return null;

  return createPortal(
    <div
      className="snapshot-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Snapshot ${project.title}`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="snapshot-dialog">
        <header className="snapshot-header">
          <div className="min-w-0">
            <h3 className="snapshot-title">{project.title}</h3>
            <p className="snapshot-sub">
              Halaman ini butuh login, jadi berikut tangkapan layarnya.
            </p>
          </div>
          <button
            type="button"
            ref={closeRef}
            className="snapshot-close"
            onClick={onClose}
            aria-label="Tutup"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </header>

        {available.length > 2 && (
          <div className="snapshot-tabs" role="tablist" aria-label="Filter perangkat">
            {available.map((d) => (
              <button
                key={d.key}
                type="button"
                role="tab"
                aria-selected={device === d.key}
                className={`snapshot-tab${device === d.key ? " is-active" : ""}`}
                onClick={() => pickDevice(d.key)}
              >
                <i className={`bi ${d.icon} me-1`}></i>
                {d.label}
              </button>
            ))}
          </div>
        )}

        <div className="snapshot-stage">
          {items.length > 1 && (
            <button type="button" className="snapshot-nav is-prev" onClick={() => go(-1)} aria-label="Sebelumnya">
              <i className="bi bi-chevron-left"></i>
            </button>
          )}
          <div className={`snapshot-figure${loaded ? " is-loaded" : ""}`}>
            {!loaded && <span className="snapshot-skeleton lazy-placeholder" role="status" aria-label="Gambar sedang dimuat" aria-hidden="true"></span>}
            <img
              key={current.id}
              src={cdn(current, "f_auto,q_auto,w_1600,c_limit")}
              alt={current.caption}
              onLoad={handleMainLoad}
              onError={() => setLoaded(true)}
              draggable={false}
            />
          </div>
          {items.length > 1 && (
            <button type="button" className="snapshot-nav is-next" onClick={() => go(1)} aria-label="Berikutnya">
              <i className="bi bi-chevron-right"></i>
            </button>
          )}
        </div>

        <p className="snapshot-caption">
          <span className="snapshot-count">
            {index + 1} / {items.length}
          </span>
          {current.caption}
        </p>

        {items.length > 1 && (
          <div className="snapshot-thumbs">
            {items.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`snapshot-thumb${i === index ? " is-active" : ""}`}
                onClick={() => setIndex(i)}
                aria-label={s.caption}
                aria-current={i === index}
              >
                <LazyImage src={cdn(s, "f_auto,q_auto,w_160,h_100,c_fill,g_north")} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default SnapshotModal;
