import { DEFAULT_WA_MESSAGE, waLink } from "../../data/contact.js";

// Tombol WhatsApp mengambang. Memakai gaya .floating-btn yang sama dengan
// tombol kembali ke atas dan toggle tema, jadi warnanya otomatis mengikuti tema.
function WhatsAppButton() {
  return (
    <a
      href={waLink(DEFAULT_WA_MESSAGE)}
      target="_blank"
      rel="noreferrer"
      className="floating-btn"
      aria-label="Hubungi lewat WhatsApp untuk pembuatan website"
      title="Chat WhatsApp"
    >
      <i className="bi bi-whatsapp"></i>
    </a>
  );
}

export default WhatsAppButton;
