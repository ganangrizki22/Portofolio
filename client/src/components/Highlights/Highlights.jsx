import useFetch from "../../hooks/useFetch.js";
import useReveal from "../../hooks/useReveal.js";
import { getExperience, getProjects, getSkills } from "../../services/api.js";

// Mengambil tahun pertama dari string periode seperti "Nov 2019 – Jul 2026"
// atau "2019 - Sekarang", lalu menghitung sudah berapa tahun berjalan sejak
// itu. Dibuat sesederhana mungkin (cari 4 digit angka pertama) supaya tidak
// perlu format tanggal yang kaku di data JSON.
function yearsSince(periodText) {
  const match = periodText?.match(/\d{4}/);
  if (!match) return null;
  const startYear = Number(match[0]);
  const years = new Date().getFullYear() - startYear;
  return years > 0 ? years : 1;
}

function Highlights() {
  const { data: experience } = useFetch(getExperience, []);
  const { data: projects } = useFetch(getProjects, []);
  const { data: skills } = useFetch(getSkills, []);
  const revealRef = useReveal();

  const years = yearsSince(experience?.[0]?.period);
  const stats = [
    years && {
      value: `${years}+`,
      label: "Tahun Pengalaman",
      icon: "bi-briefcase-fill",
    },
    projects?.length && {
      value: `${projects.length}+`,
      label: "Proyek Dikerjakan",
      icon: "bi-kanban-fill",
    },
    skills?.length && {
      value: `${skills.length}+`,
      label: "Teknologi & Tools",
      icon: "bi-stack",
    },
  ].filter(Boolean);

  // Kalau data belum siap (masih loading atau backend belum jalan),
  // jangan tampilkan apa-apa daripada menampilkan strip kosong.
  if (stats.length === 0) return null;

  return (
    <section
      className="highlights reveal border-top py-4"
      ref={revealRef}
      aria-label="Ringkasan singkat"
    >
      <div className="container">
        <div className="row g-4">
          {stats.map((stat) => (
            <div className="col-12 col-sm-4" key={stat.label}>
              <div className="d-flex align-items-center justify-content-sm-center gap-3">
              <i className={`bi ${stat.icon} fs-2 text-secondary flex-shrink-0`}></i>
              <div className="d-flex flex-column lh-sm">
                <span className="fs-4 fw-bolder">{stat.value}</span>
                <span className="small opacity-75">{stat.label}</span>
              </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Highlights;
