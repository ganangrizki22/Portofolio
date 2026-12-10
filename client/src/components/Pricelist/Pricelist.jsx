import { Link } from "react-router-dom";
import useReveal from "../../hooks/useReveal.js";
import { waLink } from "../../data/contact.js";
import { CATEGORIES, FAQ, INCLUDED, PRICELIST_HERO, TERMS } from "../../data/pricelist.js";

const formatRupiah = (value) => `Rp${value.toLocaleString("id-ID")}`;

// Tiap kartu = satu jenis website, menampilkan paket TERMURAH-nya saja.
const cheapestPlan = (category) =>
  category.plans.reduce((min, plan) => (plan.price < min.price ? plan : min));

function SectionHead({ title, text }) {
  return (
    <div className="row justify-content-center mb-4 mb-lg-5">
      <div className="col-lg-7 text-center">
        <h2 className="fw-bold">{title}</h2>
        {text && <p className="text-body mb-0">{text}</p>}
      </div>
    </div>
  );
}

function PlanCard({ category }) {
  const plan = cheapestPlan(category);
  const message = `Halo Ganang, saya tertarik membuat website ${category.label}. Boleh saya berkonsultasi?`;
  return (
    <div className="col">
      <article className="card hover-lift h-100 rounded-4 shadow-sm">
        <div className="card-body d-flex flex-column p-4">
          <span className="icon-box mb-3">
            <i className={`bi ${category.icon}`}></i>
          </span>
          <h3 className="h5 fw-bold">{category.label}</h3>
          <p className="text-body small">{category.description}</p>
          <small className="text-body fw-semibold">mulai dari</small>
          <p className="fs-2 fw-bold mb-3">{formatRupiah(plan.price)}</p>
          <ul className="list-unstyled border-top pt-3 mb-4 flex-grow-1">
            {plan.features.map((feature) => (
              <li key={feature} className="d-flex gap-2 mb-2 small">
                <i className="bi bi-check2-circle icon-gradient"></i>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            className="cta-btn cta-btn-brand w-100 justify-content-center"
            href={waLink(message)}
            target="_blank"
            rel="noreferrer"
          >
            <span>Konsultasi {category.label}</span>
            <i className="bi bi-arrow-right cta-btn-arrow"></i>
          </a>
        </div>
      </article>
    </div>
  );
}

// Accordion Bootstrap murni (data-bs-toggle="collapse"): animasi & ARIA
// ditangani Bootstrap, tanpa state React.
function Faq() {
  return (
    <div className="accordion" id="faqAccordion">
      {FAQ.map((item, index) => (
        <div className="accordion-item" key={item.q}>
          <h3 className="accordion-header">
            <button
              className={`accordion-button${index === 0 ? "" : " collapsed"}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#faq-${index}`}
              aria-expanded={index === 0}
              aria-controls={`faq-${index}`}
            >
              {item.q}
            </button>
          </h3>
          <div
            id={`faq-${index}`}
            className={`accordion-collapse collapse${index === 0 ? " show" : ""}`}
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body text-body">
              <p className={item.list || item.note ? "mb-2" : "mb-0"}>{item.a}</p>
              {item.list && (
                <ul className="list-unstyled mb-2">
                  {item.list.map((entry) => (
                    <li key={entry} className="d-flex gap-2 mb-2">
                      <i className="bi bi-check2 icon-gradient"></i>
                      <span>{entry}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.note && <p className="mb-0">{item.note}</p>}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Hanya satu item terbuka: data-bs-parent menutup item lain saat satu dibuka.
function TermsAccordion() {
  return (
    <div className="accordion" id="termsAccordion">
      {TERMS.map((group, index) => (
        <div className="accordion-item" key={group.title}>
          <h3 className="accordion-header">
            <button
              className={`accordion-button${index === 0 ? "" : " collapsed"}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#terms-${index}`}
              aria-expanded={index === 0}
              aria-controls={`terms-${index}`}
            >
              <i className={`bi ${group.icon} icon-gradient fs-5 me-3`}></i>
              {group.title}
            </button>
          </h3>
          <div
            id={`terms-${index}`}
            className={`accordion-collapse collapse${index === 0 ? " show" : ""}`}
            data-bs-parent="#termsAccordion"
          >
            <ul className="accordion-body list-unstyled text-body mb-0">
              {group.items.map((item) => (
                <li key={item} className="d-flex gap-2 mb-2">
                  <i className="bi bi-check2 icon-gradient"></i>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

function Pricelist() {
  const heroRef = useReveal();
  const plansRef = useReveal();
  const includedRef = useReveal();
  const termsRef = useReveal();
  const faqRef = useReveal();
  const ctaRef = useReveal();

  return (
    <div className="pricelist">
      <section className="py-5 reveal" ref={heroRef}>
        <div className="container text-center">
          <span className="badge rounded-pill bg-body border text-body px-4 py-2 fs-6 text-uppercase">
            <i className="bi bi-window-fullscreen icon-gradient fs-4 align-middle me-2"></i>
            {PRICELIST_HERO.eyebrow}
          </span>
          <div className="row justify-content-center">
            <div className="col-lg-9 col-xl-8">
              <h1 className="display-5 fw-bold my-4">{PRICELIST_HERO.title}</h1>
              <p className="lead text-body mb-4">{PRICELIST_HERO.text}</p>
            </div>
          </div>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            {PRICELIST_HERO.highlights.map((h) => (
              <span key={h.text} className="badge rounded-pill bg-body border text-body fw-semibold px-4 py-2 fs-6">
                <i className={`bi ${h.icon} icon-gradient fs-4 align-middle me-2`}></i>
                {h.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 reveal" id="paket" ref={plansRef}>
        <div className="container">
          <SectionHead
            title="Pilih jenis website Anda"
            text="Paket dasar untuk tiap jenis website, cocok untuk memulai. Biaya pembuatan dibayar sekali. Domain dan hosting atas nama Anda sendiri dan dibayar langsung ke penyedianya (hosting gratis tersedia untuk website kecil). Biaya akhir ditentukan setelah konsultasi sesuai kebutuhan Anda."
          />
          <div className="row row-cols-1 row-cols-lg-3 g-4">
            {CATEGORIES.map((category) => (
              <PlanCard key={category.key} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 reveal" ref={includedRef}>
        <div className="container">
          <SectionHead
            title="Yang Anda dapatkan di setiap paket"
            text="Standar kualitas yang sama, berapa pun ukuran proyeknya."
          />
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
            {INCLUDED.map((item) => (
              <div className="col" key={item.title}>
                <div className="card hover-lift h-100 rounded-4">
                  <div className="card-body p-4">
                    <span className="icon-box mb-3">
                      <i className={`bi ${item.icon}`}></i>
                    </span>
                    <h3 className="h6 fw-bold">{item.title}</h3>
                    <p className="text-body small mb-0">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 reveal" id="syarat" ref={termsRef}>
        <div className="container">
          <SectionHead
            title="Syarat & ketentuan bertransaksi"
            text="Dibuat singkat dan jelas agar kita sama-sama paham sebelum pengerjaan dimulai. Detail proyek Anda dituangkan di penawaran."
          />
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <TermsAccordion />
            </div>
          </div>
          <p className="text-body small text-center mt-4 mb-0">
            Dengan memulai pengerjaan (membayar uang muka), Anda menyatakan telah membaca dan menyetujui ketentuan ini.
          </p>
        </div>
      </section>

      <section className="py-5 reveal" ref={faqRef}>
        <div className="container">
          <SectionHead title="Pertanyaan yang sering diajukan" />
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <Faq />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-5 pb-5 reveal" ref={ctaRef}>
        <div className="container">
          <div className="pl-cta card rounded-5 text-center p-4 p-md-5">
            <h2 className="fw-bold">Belum yakin paket mana yang cocok?</h2>
            <p className="text-body mx-auto mb-4">
              Ceritakan sedikit tentang bisnis Anda dan apa yang ingin dicapai lewat website. Saya bantu pilihkan
              paket dan fitur yang sesuai.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <a
                className="cta-btn cta-btn-whatsapp cta-btn-lg"
                href={waLink("Halo Ganang, saya ingin berkonsultasi soal pembuatan website untuk bisnis saya.")}
                target="_blank"
                rel="noreferrer"
              >
                <i className="bi bi-whatsapp"></i>
                <span>Konsultasi via WhatsApp</span>
                <i className="bi bi-arrow-right cta-btn-arrow"></i>
              </a>
              <Link className="btn btn-outline-secondary btn-lg rounded-pill" to="/#projects">
                <i className="bi bi-kanban me-2"></i>
                Lihat hasil kerja saya
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Pricelist;
