import { useEffect, useState } from "react";

const reducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Membalik kartu otomatis tiap `interval` ms untuk FlipCard (mode controlled).
// Berhenti sementara saat kartu di-hover/difokus supaya tidak berebut dengan
// pengunjung yang sedang berinteraksi, dan tidak jalan sama sekali jika
// pengguna memilih "kurangi animasi".
export default function useAutoFlip(interval = 2000) {
  const [flipped, setFlipped] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reducedMotion()) return;
    const id = setInterval(() => setFlipped((prev) => !prev), interval);
    return () => clearInterval(id);
  }, [paused, interval]);

  const pauseProps = {
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  };

  return { flipped, setFlipped, pauseProps };
}
