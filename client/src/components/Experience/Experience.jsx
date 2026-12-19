import useFetch from "../../hooks/useFetch.js";
import { initialExperience } from "../../data/initial.js";
import useReveal from "../../hooks/useReveal.js";
import { getExperience } from "../../services/api.js";
import Skeleton from "../Skeleton/Skeleton.jsx";
import LazyImage from "../LazyImage/LazyImage.jsx";

function Experience() {
  const { data: experience, loading, error } = useFetch(getExperience, [], initialExperience);
  const revealRef = useReveal();

  return (
    <section id="experience" className="section experience-section reveal" ref={revealRef}>
      <div className="container">
        <h2 className="section-title mb-4">Pengalaman</h2>

        {loading && (
          <div aria-busy="true" aria-label="Memuat data pengalaman">
            <Skeleton className="skeleton-text" style={{ maxWidth: 220, height: "1.3rem" }} />
            <Skeleton className="skeleton-text" style={{ maxWidth: 160 }} />
            <Skeleton className="skeleton-text mt-3" />
            <Skeleton className="skeleton-text" />
            <Skeleton className="skeleton-text" style={{ maxWidth: "60%" }} />
          </div>
        )}
        {error && (
          <p className="text-danger">Gagal memuat data pengalaman.</p>
        )}

        <div className="experience-timeline">
          {experience?.map((item) => (
            <div className="experience-item" key={item.id}>
              <div className="d-flex flex-wrap align-items-baseline justify-content-between gap-2">
                <h3 className="h5 mb-1">
                  <i className="bi bi-briefcase-fill me-2"></i>
                  {item.role}
                </h3>
                <span className="small fw-medium text-body-secondary">
                  <i className="bi bi-calendar3 me-1"></i>
                  {item.period}
                </span>
              </div>
              <p className="d-flex flex-wrap align-items-center gap-2 fw-semibold mb-2">
                {item.companyLogo ? (
                  <span className="experience-company-logo-plate d-inline-flex align-items-center flex-shrink-0">
                    <LazyImage
                      src={item.companyLogo}
                      alt={item.company}
                      className="experience-company-logo"
                      width="360"
                      height="75"
                    />
                  </span>
                ) : (
                  <i className="bi bi-building me-1"></i>
                )}
                {item.company}
              </p>
              <ul className="list-unstyled mb-0 text-body-secondary">
                {item.points.map((point) => (
                  <li className="d-flex align-items-start gap-2 mb-1" key={point}>
                    <i className="bi bi-check2-circle flex-shrink-0 mt-1"></i>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
