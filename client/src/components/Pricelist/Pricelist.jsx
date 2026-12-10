import { useState } from "react";
import { Link } from "react-router-dom";
import useReveal from "../../hooks/useReveal.js";
import { waLink } from "../../data/contact.js";
import { CATEGORIES, FAQ, INCLUDED, PRICELIST_HERO, STEPS } from "../../data/pricelist.js";

const formatRupiah = (value) => `Rp${value.toLocaleString("id-ID")}`;

function PlanCard({ plan, categoryLabel }) {
  const message = `Halo Ganang, saya tertarik dengan paket "${plan.name}" (${categoryLabel}). Boleh saya berkonsultasi?`;
  return (
    <article className={`plan-card${plan.popular ? " is-popular" : ""}`}>
      {plan.popular && (
        <span className="plan-badge">
          <i className="bi bi-stars me-1"></i>Paling populer
        </span>
      )}
      <h3 className="plan-name">{plan.name}</h3>
      <div className="plan-price-wrap">
        {plan.price ? (
          <>
            {plan.priceNote === "mulai dari" && <span className="plan-price-note">mulai dari</span>}
            <p className="plan-price">{formatRupiah(plan.price)}</p>
            {plan.priceNote && plan.priceNote !== "mulai dari" && (
              <span className="plan-price-note">{plan.priceNote}</span>
            )}
          </>
        ) : (
          <p className="plan-price is-custom">Penawaran sesuai kebutuhan</p>
        )}
      </div>
      <p className="plan-desc">{plan.description}</p>
      <ul className="plan-features">
        {plan.features.map((feature) => (
          <li key={feature}>
            <i className="bi bi-check2-circle"></i>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <a
        className={`btn plan-cta ${plan.popular ? "btn-primary" : "btn-outline-secondary"}`}
        href={waLink(message)}
        target="_blank"
        rel="noreferrer"
      >
        Konsultasi {plan.name}
        <i className="bi bi-arrow-up-right ms-2"></i>
      </a>
    </article>
  );
}

function FaqItem({ item, open, onToggle, id }) {
  return (
    <div className="faq-item" data-open={open}>
      <h3 className="faq-heading">
        <button
          type="button"
          className="faq-trigger"
          aria-expanded={open}
          aria-controls={`faq-panel-${id}`}
          onClick={onToggle}
        >
          <span>{item.q}</span>
          <i className="bi bi-plus-lg faq-icon"></i>
        </button>
      </h3>
      <div id={`faq-panel-${id}`} className="faq-panel" role="region" {...(open ? {} : { inert: "" })}>
        <div className="faq-panel-inner">
          <p className="faq-answer">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

function Pricelist() {
  const [activeKey, setActiveKey] = useState(CATEGORIES[0].key);
  const [openFaq, setOpenFaq] = useState(0);
  const heroRef = useReveal();
  const plansRef = useReveal();
  const includedRef = useReveal();
  const stepsRef = useReveal();
  const faqRef = useReveal();
  const ctaRef = useReveal();

  const activeIndex = CATEGORIES.findIndex((c) => c.key === activeKey);
  const active = CATEGORIES[activeIndex];

  return (
    <div className="pricelist">
      {/* --- Hero --- */}
      <section className="pl-hero reveal" ref={heroRef}>
        <div className="container text-center">
          <span className="pl-eyebrow">
            <i className="bi bi-lightning-charge-fill me-2"></i>
            {PRICELIST_HERO.eyebrow}
          </span>
          <h1 className="pl-title">{PRICELIST_HERO.title}</h1>
          <p className="pl-lead">{PRICELIST_HERO.text}</p>
          <div className="pl-highlights">
            {PRICELIST_HERO.highlights.map((h) => (
              <span key={h.text} className="pl-highlight">
                <i className={`bi ${h.icon}`}></i>
                {h.text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* --- Paket harga --- */}
      <section className="pl-section reveal" id="paket" ref={plansRef}>
        <div className="container">
          <div
            className="pl-tabs"
            role="tablist"
            aria-label="Jenis website"
            style={{ "--tab-count": CATEGORIES.length, "--tab-index": activeIndex }}
          >
            <span className="pl-tabs-indicator" aria-hidden="true"></span>
            {CATEGORIES.map((category) => (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={category.key === activeKey}
                className={`pl-tab${category.key === activeKey ? " is-active" : ""}`}
                onClick={() => setActiveKey(category.key)}
              >
                <i className={`bi ${category.icon}`}></i>
                <span>{category.label}</span>
              </button>
            ))}
          </div>

          <div className="pl-panel" key={active.key} role="tabpanel">
            <div className="pl-panel-head">
              <h2 className="pl-section-title">{active.title}</h2>
              <p className="pl-section-text">{active.description}</p>
            </div>
            <div className="plan-grid">
              {active.plans.map((plan) => (
                <PlanCard key={plan.name} plan={plan} categoryLabel={active.label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Yang didapat --- */}
      <section className="pl-section reveal" ref={includedRef}>
        <div className="container">
          <div className="pl-panel-head text-center">
            <h2 className="pl-section-title">Yang Anda dapatkan di setiap paket</h2>
            <p className="pl-section-text">Standar kualitas yang sama, berapa pun ukuran proyeknya.</p>
          </div>
          <div className="included-grid">
            {INCLUDED.map((item) => (
              <div className="included-card" key={item.title}>
                <span className="included-icon">
                  <i className={`bi ${item.icon}`}></i>
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Proses kerja --- */}
      <section className="pl-section reveal" ref={stepsRef}>
        <div className="container">
          <div className="pl-panel-head text-center">
            <h2 className="pl-section-title">Bagaimana prosesnya</h2>
            <p className="pl-section-text">Empat langkah sederhana dari ide sampai website Anda online.</p>
          </div>
          <ol className="steps-grid">
            {STEPS.map((step, index) => (
              <li className="step-card" key={step.title}>
                <span className="step-number">{index + 1}</span>
                <span className="step-icon">
                  <i className={`bi ${step.icon}`}></i>
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section className="pl-section reveal" ref={faqRef}>
        <div className="container faq-container">
          <div className="pl-panel-head text-center">
            <h2 className="pl-section-title">Pertanyaan yang sering diajukan</h2>
          </div>
          <div className="faq-list">
            {FAQ.map((item, index) => (
              <FaqItem
                key={item.q}
                id={index}
                item={item}
                open={openFaq === index}
                onToggle={() => setOpenFaq(openFaq === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA penutup --- */}
      <section className="pl-section pl-section-last reveal" ref={ctaRef}>
        <div className="container">
          <div className="pl-cta">
            <h2>Belum yakin paket mana yang cocok?</h2>
            <p>
              Ceritakan sedikit tentang bisnis Anda dan apa yang ingin dicapai lewat website. Saya bantu pilihkan
              paket dan fitur yang sesuai.
            </p>
            <div className="pl-cta-actions">
              <a
                className="btn btn-primary btn-lg"
                href={waLink("Halo Ganang, saya ingin berkonsultasi soal pembuatan website untuk bisnis saya.")}
                target="_blank"
                rel="noreferrer"
              >
                <i className="bi bi-whatsapp me-2"></i>
                Konsultasi via WhatsApp
              </a>
              <Link className="btn btn-outline-secondary btn-lg" to="/#projects">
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
