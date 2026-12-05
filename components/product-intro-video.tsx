"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { adaFilm } from "@/lib/ada";
import { launchFilm } from "@/lib/launch-film";
import { createFilmAnalytics } from "@/lib/film-analytics";
import styles from "./product-intro-video.module.css";

type Variant = "launch" | "ada";
type Props = { locale: Locale; variant: Variant };

export function ProductIntroVideo({ locale, variant }: Props) {
  return <IntroPlayer key={`${locale}:${variant}`} locale={locale} variant={variant} />;
}

function IntroPlayer({ locale, variant }: Props) {
  const zh = locale === "zh";
  const film = variant === "launch"
    ? {
        ...launchFilm(locale),
        playLabel: zh ? "接着向前" : "Keep moving",
        playAria: zh ? "播放产品短片，52 秒" : "Play the 52-second product film",
        analyticsMethod: "launch-overview",
      }
    : {
        ...adaFilm(locale),
        language: zh ? "zh-CN" : "en-US",
        captionLabel: zh ? "简体中文" : "English",
        title: zh ? "Ada · 把周末，还给自己。" : "Ada · A little more weekend for you",
        playLabel: zh ? "把周末，还给自己" : "A little more weekend",
        playAria: zh ? "播放 Ada 介绍短片，64 秒" : "Play the 64-second Ada film",
        analyticsMethod: "ada-overview",
      };

  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const [analytics] = useState(() => createFilmAnalytics(film.analyticsMethod));

  return (
    <div className={styles.player}>
      <div className={styles.screen}>
        <video
          ref={player}
          width={1920}
          height={1080}
          controls
          playsInline
          preload="none"
          poster={film.poster}
          aria-label={film.title}
          onPlay={() => setStarted(true)}
          onPlaying={() => analytics.started()}
          onEnded={(event) => analytics.ended(event.currentTarget)}
          onCanPlay={() => setError(false)}
          onError={() => setError(true)}
        >
          <source src={film.video} type="video/mp4" onError={() => setError(true)} />
          <track kind="captions" src={film.captions} srcLang={film.language} label={film.captionLabel} />
          {film.title}
        </video>
        {!started && !error && (
          <button
            className={styles.play}
            type="button"
            aria-label={film.playAria}
            onClick={() => {
              void player.current?.play().catch(() => setStarted(false));
            }}
          >
            <Play size={24} fill="currentColor" aria-hidden="true" />
            <span>
              {film.playLabel}
              <small>{film.duration}</small>
            </span>
          </button>
        )}
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {zh ? "暂时无法播放。" : "Playback unavailable. "}
          <a href={film.video}>{zh ? "打开视频" : "Open video"}</a>
        </p>
      )}
    </div>
  );
}
