"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { adaFilm } from "@/lib/ada";
import { createFilmAnalytics } from "@/lib/film-analytics";
import { storyCopy } from "@/lib/landing-story-copy";
import { launchFilm } from "@/lib/launch-film";
import { workFilm } from "@/lib/work-film";
import type { Locale } from "@/lib/i18n/config";
import styles from "./landing-redesign.module.css";

type FilmId = "launch" | "work" | "ada";

function TheaterPlayer({
  locale,
  video,
  poster,
  captions,
  title,
  duration,
  analyticsMethod,
}: {
  locale: Locale;
  video: string;
  poster: string;
  captions: string;
  title: string;
  duration: string;
  analyticsMethod: string;
}) {
  const zh = locale === "zh";
  const playerRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const [analytics] = useState(() => createFilmAnalytics(analyticsMethod));

  return (
    <div className={styles.theaterPlayer}>
      <video
        ref={playerRef}
        width={1920}
        height={1080}
        controls
        playsInline
        preload="none"
        poster={poster}
        aria-label={title}
        onPlay={() => setStarted(true)}
        onPlaying={() => analytics.started()}
        onEnded={(event) => analytics.ended(event.currentTarget)}
        onCanPlay={() => setError(false)}
        onError={() => setError(true)}
      >
        <source src={video} type="video/mp4" onError={() => setError(true)} />
        <track
          kind="captions"
          src={captions}
          srcLang={zh ? "zh-CN" : "en-US"}
          label={zh ? "简体中文" : "English"}
        />
        {title}
      </video>

      {!started && !error && (
        <button
          type="button"
          className={styles.theaterPlayBtn}
          aria-label={`${zh ? "播放" : "Play"} ${title} (${duration})`}
          onClick={() => {
            void playerRef.current?.play().catch(() => setStarted(false));
          }}
        >
          <Play size={18} fill="currentColor" aria-hidden="true" />
          <span>{title}</span>
          <small>{duration}</small>
        </button>
      )}

      {error && (
        <p className={styles.theaterError} role="alert">
          {zh ? "暂时无法播放。" : "Playback unavailable. "}
          <a href={video}>{zh ? "打开视频" : "Open video"}</a>
        </p>
      )}
    </div>
  );
}

export function FilmTheater({ locale }: { locale: Locale }) {
  const t = storyCopy[locale].theater;
  const [active, setActive] = useState<FilmId>("launch");

  const launch = launchFilm(locale);
  const work = workFilm(locale);
  const ada = adaFilm(locale);

  const current = {
    launch: { ...launch, method: "launch-overview" },
    work: { ...work, method: "work-overview" },
    ada: {
      ...ada,
      title: locale === "zh" ? "Ada · 个人 Agent" : "Ada · Personal Agent",
      method: "ada-overview",
    },
  }[active];

  return (
    <section className={styles.theaterSection} id="film" aria-labelledby="theater-title">
      <div className={styles.theaterTop}>
        <div>
          <h2 id="theater-title">{t.title}</h2>
        </div>

        <div className={styles.theaterPills} role="tablist" aria-label={locale === "zh" ? "产品演示" : "Product films"}>
          {t.tabs.map((tab) => {
            const isActive = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={isActive ? `${styles.theaterPill} ${styles.theaterPillActive}` : styles.theaterPill}
                onClick={() => setActive(tab.id)}
              >
                {tab.label}
                <small>{tab.duration}</small>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.theaterFrame}>
        <TheaterPlayer
          key={`${locale}:${active}`}
          locale={locale}
          video={current.video}
          poster={current.poster}
          captions={current.captions}
          title={current.title}
          duration={current.duration}
          analyticsMethod={current.method}
        />
      </div>
    </section>
  );
}
