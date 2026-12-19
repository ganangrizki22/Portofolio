import useFetch from "../../hooks/useFetch.js";
import { initialTestimonials } from "../../data/initial.js";
import useReveal from "../../hooks/useReveal.js";
import { getTestimonials } from "../../services/api.js";
import Skeleton from "../Skeleton/Skeleton.jsx";

// Dipisah jadi komponen sendiri (bukan langsung di dalam .map di Testimonials)
// supaya tiap kartu bisa punya IntersectionObserver-nya masing-masing lewat
// useReveal, mengikuti pola yang sama dengan Skills/Projects.
function TestimonialCard({ testimonial, index }) {
  const revealRef = useReveal();
  const paragraphs = testimonial.quote.split("\n\n");

  return (
    <div
      className="testimonial-card reveal position-relative d-flex flex-column h-100 p-4 border rounded-3"
      ref={revealRef}
      style={{ "--reveal-delay": `${Math.min(index * 120, 400)}ms` }}
    >
      <i className="bi bi-quote testimonial-quote-icon fs-2 lh-1 mb-2"></i>

      <div className="testimonial-body flex-grow-1">
        {paragraphs.map((paragraph, i) => (
          <p className={i < paragraphs.length - 1 ? "mb-3" : "mb-0"} key={i}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-4 pt-3 border-top">
        <p className="fw-bold mb-0">{testimonial.name}</p>
        <p className="small text-body-secondary mb-0">{testimonial.title}</p>
        {testimonial.relation && (
          <p className="small text-body-secondary mt-1 mb-0">
            <i className="bi bi-person-check-fill text-body me-1"></i>
            {testimonial.relation}
          </p>
        )}
        <p className="d-flex flex-wrap column-gap-3 row-gap-1 small text-body-secondary mt-2 mb-0">
          {testimonial.source && (
            <span className="testimonial-source fw-semibold">
              <i className="bi bi-linkedin me-1"></i>
              {testimonial.source}
            </span>
          )}
          {testimonial.date && (
            <span>{testimonial.date}</span>
          )}
        </p>
      </div>
    </div>
  );
}

function Testimonials() {
  const { data: testimonials, loading, error } = useFetch(getTestimonials, [], initialTestimonials);
  const revealRef = useReveal();

  return (
    <section
      id="testimonials"
      className="section testimonials-section reveal"
      ref={revealRef}
    >
      <div className="container">
        <h2 className="section-title mb-2">Kesan dari Rekan</h2>
        <p className="text-body-secondary col-lg-8 px-0 mb-4">
          Rekomendasi asli dari rekan dan atasan yang pernah bekerja langsung
          dengan saya, diambil dari profil LinkedIn saya.
        </p>

        {loading && (
          <div className="row g-4" aria-busy="true" aria-label="Memuat kesan dari rekan">
            <div className="col-md-6">
              <Skeleton className="skeleton-card" />
            </div>
            <div className="col-md-6">
              <Skeleton className="skeleton-card" />
            </div>
          </div>
        )}
        {error && <p className="text-danger">Gagal memuat kesan dari rekan.</p>}

        <div className="row g-4">
          {testimonials?.map((testimonial, index) => (
            <div className="col-md-6" key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
