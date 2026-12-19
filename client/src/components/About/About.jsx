import useFetch from "../../hooks/useFetch.js";
import { initialProfile } from "../../data/initial.js";
import useReveal from "../../hooks/useReveal.js";
import { getProfile } from "../../services/api.js";
import FlipCard from "../FlipCard/FlipCard.jsx";
import useAutoFlip from "../../hooks/useAutoFlip.js";
import Skeleton from "../Skeleton/Skeleton.jsx";
import LazyImage from "../LazyImage/LazyImage.jsx";
import useSiteTheme from "../../hooks/useSiteTheme.js";
import ReflectiveCard from "../ReflectiveCard/ReflectiveCard.jsx";

// Satu sisi kartu foto: bingkai logam yang memantulkan cahaya (ReflectiveCard)
// berisi foto + nama/peran. Tilt & cahaya diurus ReflectiveCard, flip diurus FlipCard.
function PhotoFace({ src, alt, name, role }) {
  const theme = useSiteTheme(); // logam gelap/terang mengikuti tema situs
  return (
    <ReflectiveCard
      theme={theme}
      width="100%"
      height="100%"
      radius={20}
      intro={false}
      tiltStrength={9}
      shine={1.1}
      glare={0.6}
      bevel={4}
      style={{ "--rc-pad": "10px" }}
    >
      <div className="about-rc-photo">
        <LazyImage src={src} alt={alt} className="about-flip-img" draggable={false} />
      </div>
      <div className="about-rc-caption">
        <strong>{name}</strong>
        <span>{role}</span>
      </div>
    </ReflectiveCard>
  );
}

function About() {
  const { data: profile, loading, error } = useFetch(getProfile, [], initialProfile);
  const revealRef = useReveal();
  const { flipped, setFlipped, pauseProps } = useAutoFlip(2000);

  return (
    <section id="about" className="section about-section reveal" ref={revealRef}>
      <div className="container">
        <h2 className="section-title mb-4">Tentang Saya</h2>

        {loading && (
          <div className="row align-items-center g-4 my-3" aria-busy="true" aria-label="Memuat data profil">
            <div className="col-lg-4 d-flex justify-content-center">
              <Skeleton className="about-avatar" />
            </div>
            <div className="col-lg-8">
              <Skeleton className="skeleton-text" />
              <Skeleton className="skeleton-text" />
              <Skeleton className="skeleton-text" style={{ maxWidth: "70%" }} />
              <Skeleton className="skeleton-text mt-3" style={{ maxWidth: 220 }} />
              <Skeleton className="skeleton-text" style={{ maxWidth: 260 }} />
            </div>
          </div>
        )}
        {error && (
          <p className="text-danger">
            Gagal memuat data profil. Pastikan backend (server Node.js) sudah
            berjalan.
          </p>
        )}

        {profile && (
          <div className="row align-items-center g-4 my-3">
            {profile.aboutPhoto && (
              <div className="col-lg-4 d-flex justify-content-center">
                <div {...pauseProps}>
                <FlipCard
                  flipped={flipped}
                  onFlipChange={setFlipped}
                  front={<PhotoFace src={profile.aboutPhoto} alt={profile.name} name={profile.name} role={profile.title || profile.role} />}
                  back={
                    <PhotoFace
                      src={profile.aboutPhotoBack || profile.aboutPhoto}
                      alt={`${profile.name} (foto kedua)`}
                      name={profile.name}
                      role={profile.title || profile.role}
                    />
                  }
                  axis="y"
                  width={300}
                  height={381}
                  radius={20}
                  tilt={false}
                  glare={false}
                  background="transparent"
                  ariaLabel="Balik kartu foto"
                />
                </div>
              </div>
            )}
            <div className={profile.aboutPhoto ? "col-lg-8" : "col-lg-12"}>
              <p className="about-text">{profile.about}</p>
              <ul className="list-unstyled icon-list">
                <li className="d-flex align-items-baseline gap-2 mb-2">
                  <i className="bi bi-geo-alt-fill"></i>
                  <strong>Lokasi:</strong> {profile.location}
                </li>
                {profile.email && (
                  <li className="d-flex align-items-baseline gap-2 mb-2">
                    <i className="bi bi-envelope-fill"></i>
                    <strong>Email:</strong>{" "}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </li>
                )}
                {profile.phone && (
                  <li className="d-flex align-items-baseline gap-2 mb-2">
                    <i className="bi bi-telephone-fill"></i>
                    <strong>Telepon:</strong>{" "}
                    <a href={`tel:${profile.phone.replace(/[\s-]/g, "")}`}>
                      {profile.phone}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        )}

        {profile &&
          (profile.education?.length > 0 || profile.languages?.length > 0) && (
            <div className="row g-4 mt-4 pt-4 border-top">
              {profile.education?.length > 0 && (
                <div className="col-md-6">
                  <h3 className="h5 mb-3">
                    <i className="bi bi-mortarboard-fill me-2"></i>
                    Pendidikan
                  </h3>
                  {profile.education.map((edu) => (
                    <div className="d-flex align-items-center gap-3 mb-2" key={edu.school}>
                      {edu.logo && (
                        <LazyImage
                          src={edu.logo}
                          alt={edu.school}
                          className="education-logo"
                        />
                      )}
                      <div>
                        <p className="mb-0 fw-semibold">{edu.school}</p>
                        <p className="mb-0 text-body-secondary">
                          {edu.degree} ({edu.period})
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {profile.languages?.length > 0 && (
                <div className="col-md-6">
                  <h3 className="h5 mb-3">
                    <i className="bi bi-translate me-2"></i>
                    Bahasa
                  </h3>
                  <ul className="list-unstyled icon-list">
                    {profile.languages.map((lang) => (
                      <li className="d-flex align-items-baseline gap-2 mb-2" key={lang.name}>
                        <i className="bi bi-check-circle-fill"></i>
                        {lang.name} – {lang.level}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
      </div>
    </section>
  );
}

export default About;
