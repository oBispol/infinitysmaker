import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import type { SiteContent } from "../content/site";

export function VideoSection({ video }: { video: SiteContent["video"] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      videoRef.current?.pause();
    }
  }, []);

  const toggleSound = () => {
    const element = videoRef.current;
    if (!element) return;

    const nextMuted = !muted;
    element.muted = nextMuted;
    setMuted(nextMuted);

    if (!nextMuted) {
      void element.play().catch(() => undefined);
    }
  };

  return (
    <section
      id="bastidores"
      className="bg-[radial-gradient(ellipse_at_30%_40%,#241d0d,#09090b_70%)] px-6 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
            {video.eyebrow}
          </p>
          <h2 className="font-display text-4xl leading-tight text-cream sm:text-5xl">
            {video.title}{" "}
            <em className="text-gold-metallic">{video.titleAccent}</em>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
            {video.description}
          </p>
          <p className="mt-6 text-[10px] font-semibold tracking-[0.16em] text-gold-200 uppercase">
            Toque no ícone para ouvir
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[300px]">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-[3rem] bg-gold/10 blur-2xl"
          />
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Vídeo mostrando o dia a dia do ateliê"
            className="relative aspect-[9/16] w-full rounded-[2rem] border border-gold/40 object-cover shadow-2xl"
          />

          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Ativar som do vídeo" : "Desativar som do vídeo"}
            className="absolute right-4 bottom-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-ink-950/80 text-gold backdrop-blur transition-colors hover:bg-ink-950"
          >
            {muted ? (
              <VolumeX aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Volume2 aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
