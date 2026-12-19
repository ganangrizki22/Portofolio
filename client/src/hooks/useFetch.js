import { useEffect, useState } from "react";

// Custom hook sederhana untuk mengambil data dari backend.
// fetcher: fungsi async (biasanya salah satu fungsi dari services/api.js)
// deps: dependency array, sama seperti useEffect
// initialData: (opsional) data bawaan yang dibundel bersama aplikasi. Jika
//   diisi, komponen langsung tampil tanpa menunggu jaringan (loading = false),
//   lalu data disegarkan diam-diam dari backend. Kalau backend gagal/lambat
//   (mis. cold start), data bawaan tetap dipakai dan error tidak ditampilkan.
export default function useFetch(fetcher, deps = [], initialData = null) {
  const hasInitial = initialData != null;
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(!hasInitial);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    if (!hasInitial) setLoading(true);
    fetcher()
      .then((result) => {
        if (isMounted) setData(result);
      })
      .catch((err) => {
        if (isMounted && !hasInitial) setError(err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}
