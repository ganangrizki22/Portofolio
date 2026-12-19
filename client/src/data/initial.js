// Salinan data konten yang dibundel bersama aplikasi, dipakai sebagai tampilan
// awal agar halaman langsung terisi tanpa menunggu backend. Sumber aslinya
// server/data/*.json -- jalankan `npm run sync-data` setelah mengubahnya.
import profile from "./content/profile.json";
import skills from "./content/skills.json";
import experience from "./content/experience.json";
import projects from "./content/projects.json";
import testimonials from "./content/testimonials.json";

export const initialProfile = profile;
export const initialSkills = skills;
export const initialExperience = experience;
export const initialProjects = projects;
export const initialTestimonials = testimonials;
