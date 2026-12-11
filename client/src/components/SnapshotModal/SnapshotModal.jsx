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

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;
const ZOOM_STEP = 0.5;
const RESET_VIEW = { s: 1, x: 0, y: 0 };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function SnapshotModal({ project, onClose }) {
  const [device, setDevice] = useState("all");
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  // Zoom: s = skala, x/y = geser (px) dari posisi tengah.
  const [view, setView] = useState(RESET_VIEW);
  const [dragging, setDragging] = useState(false);
  const closeRef = useRef(null);
  const figureRef = useRef(null);
  const viewRef = useRef(view);
  viewRef.current = view;
  const pointers = useRef(new Map());
  const gesture = useRef(null);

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
    setView(RESET_VIEW);
  }, [current?.id]);

  // Ubah skala dengan titik (cx, cy) -- relatif terhadap tengah gambar --
  // tetap berada di bawah kursor/jari. Geseran dibatasi agar gambar tidak
  // bisa ditarik keluar dari bingkai.
  const zoomTo = useCallback((next, cx = 0, cy = 0) => {
    setView((v) => {
      const s = clamp(next, MIN_ZOOM, MAX_ZOOM);
      if (s === MIN_ZOOM) return RESET_VIEW;
      const rect = figureRef.current?.getBoundingClientRect();
      const r = s / v.s;
      const maxX = rect ? ((s - 1) * rect.width) / 2 : Infinity;
      const maxY = rect ? ((s - 1) * rect.height) / 2 : Infinity;
      return {
        s,
        x: clamp(cx - r * (cx - v.x), -maxX, maxX),
        y: clamp(cy - r * (cy - v.y), -maxY, maxY),
      };
    });
  }, []);

  // Scroll mouse / pinch trackpad = zoom. Harus listener native non-passive
  // agar preventDefault bekerja.
  useEffect(() => {
    const el = figureRef.current;
    if (!el) return undefined;
    function onWheel(e) {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const cx = e.clientX - rect.left - rect.width / 2;
      const cy = e.clientY - rect.top - rect.height / 2;
      zoomTo(viewRef.current.s * Math.exp(-e.deltaY * 0.0015), cx, cy);
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomTo, current?.id]);

  function onPointerDown(e) {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current = { type: "pinch", dist: Math.hypot(a.x - b.x, a.y - b.y), s: view.s };
    } else if (view.s > 1) {
      gesture.current = { type: "pan", x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
      setDragging(true);
    }
  }

  function onPointerMove(e) {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (!g) return;
    const rect = figureRef.current.getBoundingClientRect();
    if (g.type === "pinch" && pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const cx = (a.x + b.x) / 2 - rect.left - rect.width / 2;
      const cy = (a.y + b.y) / 2 - rect.top - rect.height / 2;
      zoomTo(g.s * (Math.hypot(a.x - b.x, a.y - b.y) / g.dist), cx, cy);
    } else if (g.type === "pan") {
      const maxX = ((view.s - 1) * rect.width) / 2;
      const maxY = ((view.s - 1) * rect.height) / 2;
      setView((v) => ({
        ...v,
        x: clamp(g.vx + e.clientX - g.x, -maxX, maxX),
        y: clamp(g.vy + e.clientY - g.y, -maxY, maxY),
      }));
    }
  }

  function onPointerUp(e) {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2 && gesture.current?.type === "pinch") gesture.current = null;
    if (pointers.current.size === 0) {
      gesture.current = null;
      setDragging(false);
    }
  }

  // Klik dua kali: perbesar ke titik yang diklik, atau kembali ke ukuran pas.
  function onDoubleClick(e) {
    if (view.s > 1) return setView(RESET_VIEW);
    const rect = figureRef.current.getBoundingClientRect();
    zoomTo(2.5, e.clientX - rect.left - rect.width / 2, e.clientY - rect.top - rect.height / 2);
  }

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
      else if (e.key === "+" || e.key === "=") zoomTo(viewRef.current.s + ZOOM_STEP);
      else if (e.key === "-") zoomTo(viewRef.current.s - ZOOM_STEP);
      else if (e.key === "0") setView(RESET_VIEW);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, zoomTo]);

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
          <div
            ref={figureRef}
            className={`snapshot-figure${loaded ? " is-loaded" : ""}${view.s > 1 ? " is-zoomed" : ""}${dragging ? " is-dragging" : ""}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onDoubleClick={onDoubleClick}
          >
            {!loaded && <span className="snapshot-skeleton lazy-placeholder" role="status" aria-label="Gambar sedang dimuat" aria-hidden="true"></span>}
            <div
              className="snapshot-zoom"
              style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})` }}
            >
              <img
                key={current.id}
                src={cdn(current, "f_auto,q_auto,w_1600,c_limit")}
                alt={current.caption}
                onLoad={handleMainLoad}
                onError={() => setLoaded(true)}
                draggable={false}
              />
            </div>
          </div>
          <div className="snapshot-zoombar" role="group" aria-label="Zoom gambar">
            <button
              type="button"
              onClick={() => zoomTo(view.s - ZOOM_STEP)}
              disabled={view.s <= MIN_ZOOM}
              aria-label="Perkecil"
            >
              <i className="bi bi-dash-lg"></i>
            </button>
            <button
              type="button"
              className="snapshot-zoom-level"
              onClick={() => setView(RESET_VIEW)}
              disabled={view.s === 1}
              aria-label="Kembalikan ukuran semula"
              title="Kembalikan ukuran semula"
            >
              {Math.round(view.s * 100)}%
            </button>
            <button
              type="button"
              onClick={() => zoomTo(view.s + ZOOM_STEP)}
              disabled={view.s >= MAX_ZOOM}
              aria-label="Perbesar"
            >
              <i className="bi bi-plus-lg"></i>
            </button>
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
