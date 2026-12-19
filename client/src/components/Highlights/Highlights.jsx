import useFetch from "../../hooks/useFetch.js";
import { initialExperience, initialProjects, initialSkills } from "../../data/initial.js";
import useReveal from "../../hooks/useReveal.js";
import { getExperience, getProjects, getSkills } from "../../services/api.js";

const MONTHS = ["jan", "feb", "mar", "apr", "mei|may", "jun", "jul", "agu|aug", "sep", "okt|oct", "nov", "des|dec"];

// Mengubah teks seperti "Nov 2019" / "2019" menjadi nomor bulan sejak tahun 0
// (tahun * 12 + bulan). Bulan boleh singkatan Indonesia atau Inggris; kalau
// bulan tidak ada, dianggap Januari.
function toMonths(text) {
  const year = text?.match(/\d{4}/)?.[0];
  if (!year) return null;
  const month = MONTHS.findIndex((m) => new RegExp(`\\b(${m})`, "i").test(text));
  return Number(year) * 12 + Math.max(month, 0);
}

// Lama pengalaman dalam TAHUN PENUH dari string periode seperti
// "Nov 2019 – Jul 2026" (selesai di Jul 2026 -> 6 tahun 8 bulan -> 6) atau
// "Nov 2019 – Sekarang" (dihitung sampai hari ini).
function yearsSince(periodText) {
  const [startText, endText] = (periodText ?? "").split(/\s[–-]\s/);
  const start = toMonths(startText);
  if (start === null) return null;
  const now = new Date();
  const end = toMonths(endText) ?? now.getFullYear() * 12 + now.getMonth();
  const years = Math.floor((end - start) / 12);
  return years > 0 ? years : 1;
}

function Highlights() {
  const { data: experience } = useFetch(getExperience, [], initialExperience);
  const { data: projects } = useFetch(getProjects, [], initialProjects);
  const { data: skills } = useFetch(getSkills, [], initialSkills);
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
