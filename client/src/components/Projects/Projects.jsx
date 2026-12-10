import { useEffect, useState } from "react";
import useFetch from "../../hooks/useFetch.js";
import useReveal from "../../hooks/useReveal.js";
import { getProjects } from "../../services/api.js";
import ScrollStack, { ScrollStackItem } from "../ScrollStack/ScrollStack.jsx";
import BorderGlow from "../BorderGlow/BorderGlow.jsx";
import useSiteTheme from "../../hooks/useSiteTheme.js";
import Skeleton from "../Skeleton/Skeleton.jsx";
import LazyImage from "../LazyImage/LazyImage.jsx";
import SnapshotModal from "../SnapshotModal/SnapshotModal.jsx";

// Tiap proyek jadi satu kartu ScrollStack: kartu menempel di atas saat
// di-scroll dan kartu berikutnya menumpuk di atasnya. Animasi masuknya
// diurus ScrollStack sendiri, jadi panel tidak memakai class "reveal".
// Warna dasar kartu harus hex OPAK (BorderGlow mendeteksi terang/gelap dari
// hex-nya, dan kartu ScrollStack saling menimpa). Nilainya setara tint
// --surface-alt / --surface-alt-2 di atas --surface pada tiap tema.
const CARD_BG = {
  light: ["#f5f5f5", "#ededed"],
  dark: ["#1e1e1e", "#252525"],
};

function ProjectPanel({ project, index }) {
  const theme = useSiteTheme();
  const [showSnapshots, setShowSnapshots] = useState(false);
  const hasSnapshots = project.snapshots?.length > 0;
  const cardBg = CARD_BG[theme][index % 2];
  const hasLinks = project.demoUrl || project.repoUrl;
  // internalUrl bisa berupa halaman di situs sendiri atau link keluar (mis.
  // https://ovelia.my.id) -- kalau bentuknya URL lengkap, buka di tab baru
  // supaya pengunjung tidak "kelempar" keluar dari portofolio tanpa sadar.
  const isExternalInternalUrl = /^https?:\/\//.test(project.internalUrl || "");

  return (
    <ScrollStackItem itemClassName="project-panel">
      <BorderGlow
        className="project-panel-glow"
        borderRadius={20}
        backgroundColor={cardBg}
        glowColor={theme === "light" ? "270 70 55" : "270 80 80"}
        colors={["#c084fc", "#f472b6", "#38bdf8"]}
        glowRadius={36}
        fillOpacity={theme === "light" ? 0.25 : 0.5}
      >
        <div className="project-panel-inner">
          <div className="project-panel-visual">
            {project.image ? (
              <div className="project-panel-frame">
                <div className="project-panel-frame-bar">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <LazyImage
                  src={project.image}
                  alt={`Tampilan ${project.title}`}
                  loading="lazy"
                />

                {(hasSnapshots || project.internalUrl) && (
                  <div className="project-panel-overlay">
                    <div className="project-panel-overlay-inner">
                      <i className="bi bi-box-arrow-up-right"></i>
                      <p className="project-panel-overlay-title">{project.title}</p>
                      {hasSnapshots ? (
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => setShowSnapshots(true)}
                        >
                          <i className="bi bi-images me-1"></i> Lihat Snapshot
                        </button>
                      ) : (
                        <a
                          href={project.internalUrl}
                          className="btn btn-primary"
                          {...(isExternalInternalUrl
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                        >
                          Pergi Ke <i className="bi bi-arrow-right ms-1"></i>
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="project-panel-confidential">
                <i className="bi bi-shield-lock-fill"></i>
                <p className="mb-0 fw-semibold">Proyek Internal</p>
                {project.company && (
                  <p className="mb-0 project-panel-confidential-company">
                    {project.company}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="project-panel-body">
            <div className="project-panel-index small fw-bold text-body-secondary mb-2">
              {String(index + 1).padStart(2, "0")}
            </div>
            <h3 className="h4 fw-bold d-flex align-items-start gap-2 mb-3">
              <i className="bi bi-folder2-open flex-shrink-0"></i>
              <span>{project.title}</span>
            </h3>
            <p className="project-panel-desc text-body-secondary mb-3">{project.description}</p>
            <div className="project-panel-tags">
              {project.tags.map((tag) => (
                <span className="badge project-badge me-1" key={tag}>
                  <i className="bi bi-tag-fill me-1"></i>
                  {tag}
                </span>
              ))}
            </div>
            {project.secondtags?.length > 0 && (
              <div className="project-panel-tags">
                {project.secondtags.map((tagsecond) => (
                  <span className="badge project-badge me-1" key={tagsecond}>
                    <i className="bi bi-tag me-1"></i>
                    {tagsecond}
                  </span>
                ))}
              </div>
            )}

            <div className="d-flex flex-wrap gap-2 mt-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <i className="bi bi-box-arrow-up-right me-1"></i>
                  Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-secondary"
                >
                  <i className="bi bi-github me-1"></i>
                  Kode Sumber
                </a>
              )}
              {!hasLinks && !hasSnapshots && !project.internalUrl && project.company && (
                <span className="badge project-panel-internal-badge">
                  <i className="bi bi-building-lock me-1"></i>
                  Proyek Perusahaan &middot; Tidak Dipublikasikan
                </span>
              )}
            </div>
          </div>
        </div>
      </BorderGlow>
      {showSnapshots && (
        <SnapshotModal project={project} onClose={() => setShowSnapshots(false)} />
      )}
    </ScrollStackItem>
  );
}

// Efek tumpukan dipakai di semua lebar layar. Di ponsel kartu dipendekkan
// lewat CSS (gambar lebih rendah, deskripsi dipotong 3 baris, padding kecil)
// supaya tingginya muat di layar dan tombolnya tetap terjangkau.
// Posisi pin harus di bawah navbar fixed.
const WIDE_QUERY = "(min-width: 768px)";
const stackSettings = {
  wide: { stackPosition: 96, itemStackDistance: 18, itemDistance: 64 },
  narrow: { stackPosition: 80, itemStackDistance: 10, itemDistance: 40 },
};

function useIsWide() {
  const [isWide, setIsWide] = useState(
    () => window.matchMedia(WIDE_QUERY).matches
  );

  useEffect(() => {
    const query = window.matchMedia(WIDE_QUERY);
    const onChange = (e) => setIsWide(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return isWide;
}

function Projects() {
  const { data: projects, loading, error } = useFetch(getProjects, []);
  const revealRef = useReveal();
  const isWide = useIsWide();

  return (
    <section
      id="projects"
      className="section projects-section reveal"
      ref={revealRef}
    >
      <div className="container">
        <h2 className="section-title mb-2">Proyek</h2>
        <p className="projects-hint mb-4">
          Beberapa proyek yang pernah saya kerjakan.
        </p>

        {loading && (
          <div aria-busy="true" aria-label="Memuat data proyek">
            <Skeleton className="skeleton-card" />
            <Skeleton className="skeleton-card" />
          </div>
        )}
        {error && <p className="text-danger">Gagal memuat data proyek.</p>}

        {projects?.length > 0 && (
          <ScrollStack
            className="projects-stack"
            useWindowScroll
            smoothScroll={false}
            itemScale={0.04}
            baseScale={0.88}
            dimAmount={0.22}
            holdDistance={80}
            {...stackSettings[isWide ? "wide" : "narrow"]}
          >
            {projects.map((project, index) => (
              <ProjectPanel project={project} index={index} key={project.id} />
            ))}
          </ScrollStack>
        )}
      </div>
    </section>
  );
}

export default Projects;
