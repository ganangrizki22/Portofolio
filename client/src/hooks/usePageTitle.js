import { useEffect } from "react";

// Mengatur judul tab browser per halaman.
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
