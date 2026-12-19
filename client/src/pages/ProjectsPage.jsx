import useFetch from "../hooks/useFetch.js";
import { initialProjects } from "../data/initial.js";
import { getProjects } from "../services/api.js";
import Projects from "../components/Projects/Projects.jsx";
import Skeleton from "../components/Skeleton/Skeleton.jsx";
import usePageTitle from "../hooks/usePageTitle.js";

// Halaman proyek (/proyek): proyek perusahaan (Indonetwork) dan proyek
// demo (Ovelia) dipisah jadi dua section. Proyek perusahaan = yang punya
// field "company"; sisanya proyek demo pribadi.
function ProjectsPage() {
  usePageTitle(
    "Proyek — Ganang Rizki Haryadi",
    "Proyek perusahaan Indonetwork dan proyek demo Ovelia yang pernah dikerjakan Ganang Rizki Haryadi, Website Developer.",
    "/proyek",
  );
  const { data: projects, loading, error } = useFetch(getProjects, [], initialProjects);

  const company = projects?.filter((p) => p.company) ?? [];
  const demo = projects?.filter((p) => !p.company) ?? [];

  return (
    <div className="projects-page">
      {loading && (
        <div className="container section" aria-busy="true" aria-label="Memuat data proyek">
          <Skeleton className="skeleton-card" />
          <Skeleton className="skeleton-card" />
        </div>
      )}
      {error && (
        <div className="container section">
          <p className="text-danger">Gagal memuat data proyek.</p>
        </div>
      )}
      <Projects
        id="proyek-perusahaan"
        title="Proyek Perusahaan"
        hint="Proyek yang saya kerjakan di Indonetwork."
        projects={company}
      />
      <Projects
        id="proyek-demo"
        title="Proyek Demo"
        hint="Proyek demo Ovelia yang saya bangun sendiri, bisa dicoba langsung."
        projects={demo}
      />
    </div>
  );
}

export default ProjectsPage;
