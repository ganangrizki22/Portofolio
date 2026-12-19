import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import useReveal from "../../hooks/useReveal.js";
import { waLink } from "../../data/contact.js";
import { CATEGORIES, FAQ, INCLUDED, PRICELIST_HERO, TERMS, THIRD_PARTY } from "../../data/pricelist.js";

const formatRupiah = (value) => `Rp${value.toLocaleString("id-ID")}`;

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
  const [planIndex, setPlanIndex] = useState(0);
  const plan = category.plans[planIndex];
  const message = `Halo Ganang, saya tertarik dengan paket ${plan.name}. Boleh saya berkonsultasi?`;
  return (
    <div className="col">
      <article className="card hover-lift h-100 rounded-4 shadow-sm">
        <div className="card-body d-flex flex-column p-4">
          <div className="d-flex align-items-center gap-3 mb-3">
            <span className="icon-box flex-shrink-0">
              <i className={`bi ${category.icon}`}></i>
            </span>
            <h3 className="h5 fw-bold mb-0">{category.label}</h3>
          </div>
          <p className="text-body small">{category.description}</p>
          {category.plans.length > 1 && (
            <div
              className="plan-switch mb-3"
              role="group"
              aria-label={`Pilih paket ${category.label}`}
              style={{ "--plan-count": category.plans.length, "--plan-index": planIndex }}
            >
              {category.plans.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  className={`plan-switch-btn${index === planIndex ? " is-active" : ""}`}
                  aria-pressed={index === planIndex}
                  onClick={() => setPlanIndex(index)}
                >
                  {item.tab}
                </button>
              ))}
            </div>
          )}
          <small className="text-body fw-semibold">{plan.priceLabel ?? (category.plans.length > 1 ? "harga paket" : "mulai dari")}</small>
          <p className="fs-2 fw-bold mb-1">{formatRupiah(plan.price)}</p>
          <a className="small text-body mb-3 align-self-start" href="#biaya-pihak-ketiga">
            + biaya di luar paket <i className="bi bi-arrow-down-short"></i>
          </a>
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
            <span>{category.cta}</span>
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

// Jeda antar kartu pada putaran otomatis, dan lamanya putaran ditahan setelah
// pengunjung menyentuh/memakai tombol sendiri.
const AUTO_MS = 7000;
const RESUME_DELAY_MS = 10000;

// Slider biaya pihak ketiga (scroll-snap): 1 kartu di ponsel, 2 di tablet,
// 3 di desktop. Berputar sendiri satu kartu tiap 7 detik dan kembali ke awal
// setelah kartu terakhir. Putaran berhenti saat kursor di atasnya, saat
// disentuh, saat fokus keyboard, saat di luar layar, dan jika pengunjung
// memilih "kurangi gerakan".
function CostSlider({ items }) {
  const trackRef = useRef(null);
  const [pos, setPos] = useState({ active: 0, pages: items.length });
  const pausedRef = useRef(false);
  const resumeAtRef = useRef(0);
  const inViewRef = useRef(true);

  // Ukuran satu langkah (lebar kartu + jarak), jumlah kartu yang terlihat,
  // jumlah "halaman" (posisi berhenti), dan halaman aktif.
  const measure = useCallback(() => {
    const el = trackRef.current;
    const first = el?.firstElementChild;
    if (!first) return null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const step = first.offsetWidth + gap;
    const perView = Math.max(1, Math.round((el.clientWidth + gap) / step));
    const pages = Math.max(1, items.length - perView + 1);
    const active = Math.min(pages - 1, Math.max(0, Math.round(el.scrollLeft / step)));
    return { el, step, pages, active };
  }, [items.length]);

  const sync = useCallback(() => {
    const m = measure();
    if (!m) return;
    setPos((prev) => (prev.active === m.active && prev.pages === m.pages ? prev : { active: m.active, pages: m.pages }));
  }, [measure]);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const goTo = useCallback(
    (index) => {
      const m = measure();
      if (m) m.el.scrollTo({ left: index * m.step, behavior: "smooth" });
    },
    [measure]
  );

  // Maju/mundur satu kartu; melewati ujung = lompat ke ujung seberang.
  const move = useCallback(
    (direction) => {
      const m = measure();
      if (m) goTo((m.active + direction + m.pages) % m.pages);
    },
    [measure, goTo]
  );

  // Hanya berputar selagi slider terlihat di layar.
  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = setInterval(() => {
      if (pausedRef.current || document.hidden || !inViewRef.current) return;
      if (Date.now() < resumeAtRef.current) return;
      move(1);
    }, AUTO_MS);
    return () => clearInterval(timer);
  }, [move]);

  const pause = () => (pausedRef.current = true);
  const resume = (delay = 0) => {
    pausedRef.current = false;
    resumeAtRef.current = Date.now() + delay;
  };

  return (
    <div
      className="cost-carousel"
      onMouseEnter={pause}
      onMouseLeave={() => resume()}
      onTouchStart={pause}
      onTouchEnd={() => resume(RESUME_DELAY_MS)}
      onTouchCancel={() => resume(RESUME_DELAY_MS)}
      onFocus={(e) => e.target.matches(":focus-visible") && pause()}
      onBlur={() => resume()}
    >
      <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
        <small className="text-body">
          <i className="bi bi-arrow-left-right me-1"></i>
          {items.length} layanan pendukung
        </small>
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm rounded-circle cost-slider-btn"
            aria-label="Layanan sebelumnya"
            onClick={() => { resume(RESUME_DELAY_MS); move(-1); }}
          >
            <i className="bi bi-chevron-left"></i>
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary btn-sm rounded-circle cost-slider-btn"
            aria-label="Layanan berikutnya"
            onClick={() => { resume(RESUME_DELAY_MS); move(1); }}
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>
      </div>
      <div
        className="cost-slider"
        ref={trackRef}
        onScroll={sync}
        role="region"
        aria-label="Daftar biaya layanan pihak ketiga"
        tabIndex={0}
      >
        {items.map((item) => (
          <div className="cost-slide" key={item.title}>
            <div className="card hover-lift h-100 rounded-4">
              <div className="card-body p-4 d-flex flex-column">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <span className="icon-box flex-shrink-0">
                    <i className={`bi ${item.icon}`}></i>
                  </span>
                  <h3 className="h6 fw-bold mb-0 flex-grow-1">{item.title}</h3>
                  <span className="badge rounded-pill bg-body border text-body fw-semibold">{item.tag}</span>
                </div>
                <p className="text-body small">{item.purpose}</p>
                <p className="fs-4 fw-bold lh-sm mb-0">{item.price}</p>
                <small className="text-body d-block mb-3">{item.unit}</small>
                <p className="text-body small border-top pt-3 flex-grow-1">{item.detail}</p>
                <div className="border-top pt-3">
                  <small className="text-body d-block mb-2">Dibutuhkan untuk</small>
                  <div className="d-flex flex-wrap gap-1">
                    {item.needs.map((need) => (
                      <span key={need} className="badge rounded-pill bg-body-secondary text-body fw-normal">
                        {need}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="cost-dots" role="group" aria-label="Pilih posisi slider">
        {Array.from({ length: pos.pages }, (_, i) => (
          <button
            key={i}
            type="button"
            className={`cost-dot${i === pos.active ? " is-active" : ""}`}
            aria-label={`Ke layanan ${i + 1}`}
            aria-current={i === pos.active}
            onClick={() => {
              resume(RESUME_DELAY_MS);
              goTo(i);
            }}
          ></button>
        ))}
      </div>
    </div>
  );
}

function Pricelist() {
  const heroRef = useReveal();
  const plansRef = useReveal();
  const thirdPartyRef = useReveal();
  const includedRef = useReveal();
  const termsRef = useReveal();
  const faqRef = useReveal();
  const ctaRef = useReveal();

  return (
    <div className="pricelist">
      <section className="py-5 reveal" ref={heroRef}>
        <div className="container text-center">
          <span className="badge text-wrap rounded-pill bg-body border text-body px-3 px-sm-4 py-2 fs-6 text-uppercase">
            <i className="bi bi-window-fullscreen icon-gradient fs-5 align-middle me-1 me-sm-2"></i>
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
              <span key={h.text} className="badge text-wrap rounded-pill bg-body border text-body fw-semibold px-3 px-sm-4 py-2 fs-6">
                <i className={`bi ${h.icon} icon-gradient fs-5 align-middle me-1 me-sm-2`}></i>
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
            text="Paket dasar untuk tiap jenis website, cocok untuk memulai. Biaya pembuatan dibayar sekali ke saya. Domain dan layanan pendukung dibayar langsung ke penyedianya, rinciannya di bawah. Biaya akhir ditentukan setelah konsultasi sesuai kebutuhan Anda."
          />
          <div className="row row-cols-1 row-cols-lg-2 row-cols-xxl-4 g-4">
            {CATEGORIES.map((category) => (
              <PlanCard key={category.key} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 reveal" id="biaya-pihak-ketiga" ref={thirdPartyRef}>
        <div className="container">
          <div className="text-center mb-3">
            <span className="badge d-inline-flex align-items-center rounded-pill bg-body border text-body px-3 px-sm-4 py-2 fs-6 fw-semibold">
              <i className="bi bi-exclamation-circle icon-gradient fs-5 align-middle me-1 me-sm-2"></i>
              {THIRD_PARTY.eyebrow}
            </span>
          </div>
          <SectionHead title={THIRD_PARTY.title} text={THIRD_PARTY.text} />

          <div className="row g-3 mb-4 justify-content-center">
            {[THIRD_PARTY.toMe, THIRD_PARTY.toProvider].map((box, index) => (
              <div className="col-md-6 col-lg-5" key={box.label}>
                <div className={`card h-100 rounded-4${index === 0 ? " border-2 shadow-sm" : ""}`}>
                  <div className="card-body p-4">
                    <span className="badge text-wrap rounded-pill bg-body border text-body fw-semibold mb-3">{box.label}</span>
                    <p className="fs-3 fw-bold lh-sm mb-1">{box.price}</p>
                    <p className="text-body small mb-3">{box.text}</p>
                    <ul className="list-unstyled border-top pt-3 mb-0">
                      {box.points.map((point) => (
                        <li key={point} className="d-flex gap-2 mb-2 small">
                          <i className="bi bi-check2-circle icon-gradient"></i>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <CostSlider items={THIRD_PARTY.items} />

          <p className="text-body small text-center mt-4 mb-0">
            <i className="bi bi-info-circle me-1"></i>
            {THIRD_PARTY.note}{" "}
            <a
              href={waLink("Halo Ganang, saya ingin menanyakan perkiraan biaya domain dan layanan pendukung untuk website saya.")}
              target="_blank"
              rel="noreferrer"
            >
              Tanyakan perkiraan untuk proyek Anda
            </a>
          </p>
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
              <Link className="btn btn-outline-secondary btn-lg rounded-pill" to="/proyek">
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
