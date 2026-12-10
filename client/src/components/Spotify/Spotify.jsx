import { useEffect, useState } from "react";
import { getSpotifyNowPlaying } from "../../services/api.js";
import LazyImage from "../LazyImage/LazyImage.jsx";

const POLL_INTERVAL_MS = 30000;

function Spotify() {
  const [track, setTrack] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchNowPlaying = () => {
      getSpotifyNowPlaying()
        .then((data) => {
          if (isMounted) setTrack(data);
        })
        .catch(() => {
          if (isMounted) setTrack(null);
        });
    };

    fetchNowPlaying();
    const intervalId = setInterval(fetchNowPlaying, POLL_INTERVAL_MS);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  // Belum dikonfigurasi (SPOTIFY_CLIENT_ID kosong) atau belum ada
  // refresh token (pemilik belum login sekali) -> jangan tampilkan apa-apa.
  if (!track || !track.configured || !track.title) {
    return null;
  }

  const content = (
    <>
      <div className="spotify-widget-art position-relative flex-shrink-0 d-flex align-items-center justify-content-center overflow-hidden rounded-2">
        {track.albumArt ? (
          <LazyImage
            src={track.albumArt}
            alt={`${track.title} album art`}
            className="w-100 h-100 object-fit-cover"
          />
        ) : (
          <i className="bi bi-music-note-beamed opacity-50"></i>
        )}
        {track.isPlaying && (
          <span className="spotify-widget-bars" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </span>
        )}
      </div>
      <div className="spotify-widget-info d-flex flex-column align-items-start text-start">
        <span className="spotify-widget-label d-inline-flex align-items-center gap-1 text-uppercase opacity-75">
          <i className="bi bi-spotify"></i>
          {track.isPlaying ? "Sedang diputar" : "Terakhir didengarkan"}
        </span>
        <span className="spotify-widget-title fw-semibold text-truncate">{track.title}</span>
        <span className="spotify-widget-artist text-truncate opacity-75">{track.artist}</span>
      </div>
    </>
  );

  return track.trackUrl ? (
    <a
      href={track.trackUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="spotify-widget d-inline-flex align-items-center gap-3 px-3 py-2 mb-3 rounded-pill text-reset text-decoration-none mw-100"
    >
      {content}
    </a>
  ) : (
    <div className="spotify-widget d-inline-flex align-items-center gap-3 px-3 py-2 mb-3 rounded-pill mw-100">
      {content}
    </div>
  );
}

export default Spotify;
