import { useEffect, useMemo, useState } from "react";
import {
  SiBootstrap,
  SiExpress,
  SiGitlab,
  SiJavascript,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiSass,
  SiSharp,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";
import useFetch from "../../hooks/useFetch.js";
import { initialSkills } from "../../data/initial.js";
import useReveal from "../../hooks/useReveal.js";
import { getSkills } from "../../services/api.js";
import LogoLoop from "../LogoLoop/LogoLoop.jsx";
import Skeleton from "../Skeleton/Skeleton.jsx";

// Ikon fallback (Bootstrap Icons) untuk skill yang tidak punya logo brand,
// misalnya "Responsive Design" atau "Debugging".
const categoryIcons = {
  Frontend: "bi-code-slash",
  Backend: "bi-hdd-network-fill",
  Tools: "bi-tools",
  "Soft Skills": "bi-people-fill",
};

const bi = (name) => <i className={`bi ${name}`} aria-hidden="true"></i>;

// Pemetaan nama skill (dari API) -> logo brand. `title` opsional untuk
// label yang lebih ringkas, `hoverColor` = warna brand saat di-hover
// (sengaja dikosongkan untuk logo yang warna aslinya hitam, supaya tidak
// hilang di tema gelap).
const skillVisuals = {
  "React.js": { node: <SiReact />, hoverColor: "#61dafb" },
  "Vue.js 3 (Composition API)": {
    node: <SiVuedotjs />,
    title: "Vue.js 3",
    hoverColor: "#42b883",
  },
  "SCSS / Sass": { node: <SiSass />, hoverColor: "#cc6699" },
  "Bootstrap 5": { node: <SiBootstrap />, hoverColor: "#7952b3" },
  "JavaScript (ES6+)": {
    node: <SiJavascript />,
    title: "JavaScript",
    hoverColor: "#f7df1e",
  },
  "C#": { node: <SiSharp />, hoverColor: "#9b4f96" },
  "Node.js": { node: <SiNodedotjs />, hoverColor: "#5fa04e" },
  "Express.js": { node: <SiExpress /> },
  "Git / GitLab": { node: <SiGitlab />, hoverColor: "#fc6d26" },
  "REST API": { node: bi("bi-diagram-3-fill") },
  "Responsive Design": { node: bi("bi-phone-fill") },
  "Debugging & Troubleshooting": {
    node: bi("bi-bug-fill"),
    title: "Debugging",
  },
  "User Experience": { node: bi("bi-cursor-fill"), title: "UX" },
};

// Teknologi yang sudah dipakai di project portofolio ini (build tool dan
// database server) tapi tidak ada di data skill dari API.
const extraFrontend = [
  { name: "Vite", node: <SiVite />, hoverColor: "#a855f7" },
];
const extraBackend = [
  { name: "PostgreSQL", node: <SiPostgresql />, hoverColor: "#4f8bd3" },
];

function toLogo(skill) {
  const visual = skillVisuals[skill.name];
  return {
    node: visual?.node ?? bi(categoryIcons[skill.category] || "bi-star-fill"),
    title: visual?.title ?? skill.name,
    hoverColor: visual?.hoverColor,
  };
}

function extraToLogo(item) {
  return { node: item.node, title: item.name, hoverColor: item.hoverColor };
}

// Ukuran loop mengikuti lebar layar: lebih kecil dan lebih lambat di
// ponsel supaya label tetap terbaca dan gerakannya tidak terlalu cepat.
const loopSizes = [
  { query: "(min-width: 992px)", logoHeight: 44, gap: 56, speed: 70 },
  { query: "(min-width: 576px)", logoHeight: 36, gap: 44, speed: 55 },
  { query: "(max-width: 575.98px)", logoHeight: 30, gap: 34, speed: 42 },
];

function pickLoopSize() {
  return loopSizes.find((s) => window.matchMedia(s.query).matches) ?? loopSizes[2];
}

function useLoopSize() {
  const [size, setSize] = useState(pickLoopSize);

  useEffect(() => {
    const queries = loopSizes.map((s) => window.matchMedia(s.query));
    const update = () => setSize(pickLoopSize());
    queries.forEach((q) => q.addEventListener("change", update));
    return () => queries.forEach((q) => q.removeEventListener("change", update));
  }, []);

  return size;
}

function Skills() {
  const { data: skills, loading, error } = useFetch(getSkills, [], initialSkills);
  const revealRef = useReveal();
  const size = useLoopSize();

  // Baris atas: skill Frontend. Baris bawah: sisanya (Backend, Tools,
  // Soft Skills). Dua baris bergerak berlawanan arah.
  const { topLogos, bottomLogos } = useMemo(() => {
    const list = skills ?? [];
    return {
      topLogos: [
        ...list.filter((s) => s.category === "Frontend").map(toLogo),
        ...extraFrontend.map(extraToLogo),
      ],
      bottomLogos: [
        ...list.filter((s) => s.category !== "Frontend").map(toLogo),
        ...extraBackend.map(extraToLogo),
      ],
    };
  }, [skills]);

  const hasSkills = !!skills?.length;

  return (
    <section id="skills" className="section skills-section reveal" ref={revealRef}>
      <div className="container">
        <h2 className="section-title mb-2">Toolkit Saya</h2>
        <p className="text-body-secondary mb-4">
          Vue.js adalah framework utama saya, sedangkan React.js framework
          kedua yang masih terus saya dalami. Berikut bahasa, framework dan
          tools yang saya pakai.
        </p>

        {loading && (
          <div aria-busy="true" aria-label="Memuat data skill">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="skeleton-pill" />
            ))}
          </div>
        )}
        {error && <p className="text-danger">Gagal memuat data skill.</p>}

        {hasSkills && (
          <div className="skills-loops d-flex flex-column gap-3 gap-md-4">
            <LogoLoop
              logos={topLogos}
              speed={size.speed}
              direction="left"
              logoHeight={size.logoHeight}
              gap={size.gap}
              labels="below"
              scaleOnHover
              ariaLabel="Skill frontend"
            />
            <LogoLoop
              logos={bottomLogos}
              speed={size.speed}
              direction="right"
              logoHeight={size.logoHeight}
              gap={size.gap}
              labels="below"
              scaleOnHover
              ariaLabel="Skill backend dan tools"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default Skills;
