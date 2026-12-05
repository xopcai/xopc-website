"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, CheckCircle2, Cpu, Hand, RotateCcw, Table2 } from "lucide-react";
import { Loopi } from "@/components/brand/loopi";
import { storyCopy } from "@/lib/landing-story-copy";
import type { Locale } from "@/lib/i18n/config";
import styles from "./landing-redesign.module.css";

export function CapabilitySpreads({ locale }: { locale: Locale }) {
  const c = storyCopy[locale];
  const p = c.pillars;

  const [revised, setRevised] = useState(false);
  const [applied, setApplied] = useState(false);
  const [takenOver, setTakenOver] = useState(false);

  return (
    <section className={styles.capabilities} id="capabilities" aria-labelledby="capabilities-title">
      <div className={styles.sectionIntro}>
        <p className={styles.eyebrow}>{c.pillarsIntro.eyebrow}</p>
        <h2 id="capabilities-title">{c.pillarsIntro.title}</h2>
      </div>

      {/* 01 · Ada Delegation */}
      <article className={styles.spread}>
        <div className={styles.spreadCopy}>
          <p className={styles.spreadIndex}>
            <span>{p.ada.num}</span>
            {p.ada.tag}
          </p>
          <h3>{p.ada.title}</h3>
          <p>{p.ada.body}</p>
          <Link className={styles.inlineLink} href={`/${locale}/ada`}>
            {p.ada.linkLabel}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.spreadStage}>
          <div className={styles.canvasCard}>
            <div className={styles.canvasPrompt}>{p.ada.visual.prompt}</div>
            <div className={styles.canvasArtifact} data-active={revised || undefined}>
              <div className={styles.canvasArtifactTop}>
                <span className={styles.miniLoopi}>
                  <Loopi variant="avatar" mood={revised ? "done" : "care"} />
                </span>
                <strong>{p.ada.visual.artifact}</strong>
                <span className={styles.pillSuccess}>
                  <CheckCircle2 size={12} aria-hidden="true" />
                  {p.ada.visual.status}
                </span>
              </div>
              <ul className={styles.minimalChecks}>
                {p.ada.visual.checks.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className={styles.subtleAction}
                onClick={() => setRevised((v) => !v)}
              >
                {revised ? <RotateCcw size={13} aria-hidden="true" /> : null}
                {revised ? p.ada.visual.revisedBtn : p.ada.visual.reviseBtn}
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* 02 · Workspace & Workbook */}
      <article className={`${styles.spread} ${styles.spreadReverse}`}>
        <div className={styles.spreadCopy}>
          <p className={styles.spreadIndex}>
            <span>{p.workspace.num}</span>
            {p.workspace.tag}
          </p>
          <h3>{p.workspace.title}</h3>
          <p>{p.workspace.body}</p>
        </div>

        <div className={styles.spreadStage}>
          <div className={styles.canvasCard}>
            <div className={styles.canvasTopLine}>
              <Table2 size={14} aria-hidden="true" />
              <span>{p.workspace.visual.file}</span>
            </div>
            <table className={styles.minimalTable}>
              <thead>
                <tr>
                  {p.workspace.visual.cols.map((col) => (
                    <th key={col}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.workspace.visual.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
                <tr className={applied ? styles.tableRowApplied : styles.tableRowDiff}>
                  <td>{locale === "zh" ? "合计" : "Total"}</td>
                  <td>255,000</td>
                  <td>{applied ? `${p.workspace.visual.diffAfter} · 350.27` : p.workspace.visual.diffBefore}</td>
                </tr>
              </tbody>
            </table>
            <div className={styles.canvasFoot}>
              <code className={styles.diffInline}>
                {applied ? `+ ${p.workspace.visual.diffAfter}` : `${p.workspace.visual.diffBefore} → ${p.workspace.visual.diffAfter}`}
              </code>
              <button
                type="button"
                className={applied ? styles.subtleActionDone : styles.subtleAction}
                onClick={() => setApplied((v) => !v)}
              >
                {applied ? <Check size={13} aria-hidden="true" /> : null}
                {applied ? p.workspace.visual.appliedBtn : p.workspace.visual.applyBtn}
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* 03 · Real Screen Control */}
      <article className={styles.spread}>
        <div className={styles.spreadCopy}>
          <p className={styles.spreadIndex}>
            <span>{p.screen.num}</span>
            {p.screen.tag}
          </p>
          <h3>{p.screen.title}</h3>
          <p>{p.screen.body}</p>
        </div>

        <div className={styles.spreadStage}>
          <div className={styles.canvasCard}>
            <div className={styles.canvasTopLine}>
              <span className={styles.windowDots} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span>{p.screen.visual.window}</span>
              <span className={takenOver ? styles.pillWarn : styles.pillLive}>
                {takenOver ? p.screen.visual.takenOver : p.screen.visual.live}
              </span>
            </div>

            <div className={styles.minimalSteps}>
              <div className={styles.minimalStep}>
                <Check size={14} aria-hidden="true" />
                <span>{p.screen.visual.stepDone}</span>
              </div>
              <div className={styles.minimalStep} data-wait={!takenOver || undefined}>
                <span className={styles.waitDot} aria-hidden="true" />
                <span>{p.screen.visual.stepWait}</span>
              </div>
            </div>

            <div className={styles.canvasFoot}>
              <button
                type="button"
                className={takenOver ? styles.subtleAction : styles.takeoverAction}
                onClick={() => setTakenOver((v) => !v)}
              >
                {takenOver ? <RotateCcw size={13} aria-hidden="true" /> : <Hand size={13} aria-hidden="true" />}
                {takenOver ? p.screen.visual.resumeBtn : p.screen.visual.takeoverBtn}
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* 04 · One Local Hub */}
      <article className={`${styles.spread} ${styles.spreadReverse}`} id="ecosystem">
        <div className={styles.spreadCopy}>
          <p className={styles.spreadIndex}>
            <span>{p.hub.num}</span>
            {p.hub.tag}
          </p>
          <h3>{p.hub.title}</h3>
          <p>{p.hub.body}</p>
        </div>

        <div className={styles.spreadStage}>
          <div className={styles.canvasCard}>
            <div className={styles.hubHead}>
              <span className={styles.hubIcon}>
                <Cpu size={18} aria-hidden="true" />
              </span>
              <div>
                <strong>{p.hub.visual.center}</strong>
                <span>{p.hub.visual.sub}</span>
              </div>
            </div>

            <dl className={styles.hubRows}>
              {p.hub.visual.groups.map((group) => (
                <div key={group.label} className={styles.hubRow}>
                  <dt>{group.label}</dt>
                  <dd>{group.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </article>
    </section>
  );
}
