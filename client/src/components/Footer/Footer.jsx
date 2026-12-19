import useFetch from "../../hooks/useFetch.js";
import { initialProfile } from "../../data/initial.js";
import { getProfile } from "../../services/api.js";

function Footer() {
  const { data: profile } = useFetch(getProfile, [], initialProfile);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light">
      <div className="container text-center py-4 d-flex flex-column align-items-center">
        <p className="mb-0 small">
          oleh {profile?.name || "Portofolio Pribadi"} &copy; {year}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
