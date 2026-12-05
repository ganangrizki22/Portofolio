// Wadah tombol mengambang di kanan bawah layar (kembali ke atas, toggle
// tema). Dipakai halaman utama dan halaman demo supaya posisinya seragam.
function FloatingActions({ children }) {
  return (
    <div className="floating-actions position-fixed bottom-0 end-0 d-flex flex-column align-items-end gap-2 m-3 m-sm-4">
      {children}
    </div>
  );
}

export default FloatingActions;
