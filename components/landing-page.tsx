import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Terminal } from "lucide-react";
import { Loopi } from "@/components/brand/loopi";
import { CapabilitySpreads } from "@/components/capability-spreads";
import { FilmTheater } from "@/components/film-theater";
import { LandingAnalytics } from "@/components/landing-analytics";
import { LandingFooter } from "@/components/landing-footer";
import { LandingHeader } from "@/components/landing-header";
import { LandingLocaleTransition } from "@/components/landing-locale-transition";
import { LandingNavState } from "@/components/landing-nav-state";
import { MobileDownloads } from "@/components/mobile-downloads";
import { ProductDesktopDownloads } from "@/components/product-desktop-downloads";
import { ProductFilmButton } from "@/components/product-film-button";
import { TerminalInstallCommands } from "@/components/terminal-install-commands";
import { storyCopy } from "@/lib/landing-story-copy";
import { launchFilm } from "@/lib/launch-film";
import type { Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { LANDING_GITHUB_REPO } from "@/lib/landing-urls";
import styles from "./landing-redesign.module.css";

export function LandingPage({
  locale,
  messages: m,
  docHome,
}: {
  locale: Locale;
  messages: Messages;
  docHome: string;
}) {
  const c = storyCopy[locale];
  const L = m.landing;
  const film = launchFilm(locale);

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "xopc",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "macOS, Windows, Linux, iOS, Android, HarmonyOS",
    description: m.meta.description,
    downloadUrl: `https://xopc.ai/${locale}#download`,
    featureList: [
      "Ada personal Agent & background specialist task delegation",
      "Governed, inspectable long-term user understanding and memory",
      "Project workspaces, versioned Library, and editable Workbooks with AI diff review",
      "Authorized Computer Use and Browser Control with one-click takeover",
      "50+ sandboxed Local Apps, bidirectional MCP, and 7 messaging channels",
    ],
    license: "https://opensource.org/license/mit",
    sameAs: [LANDING_GITHUB_REPO],
  };

  return (
    <div className={`landing-page ${styles.page}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <LandingAnalytics />
      <LandingLocaleTransition />
      <LandingNavState />
      <LandingHeader locale={locale} header={m.header} nav={L.nav} docHome={docHome} />

      <main>
        {/* 01 · Serene Gallery Brand Hero */}
        <section className={styles.hero} aria-labelledby="hero-headline">
          <div className={styles.heroAura} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div className={styles.heroLoopi}>
              <Loopi interactive language={locale} mood="care" />
            </div>

            <p className={styles.heroEyebrow}>{c.eyebrow}</p>

            <h1 id="hero-headline">
              <span className={styles.headlineLead}>{c.headlineLead}</span>
              <br />
              <span className={styles.headlineAccent}>{c.headlineAccent}</span>
            </h1>

            <p className={styles.heroDesc}>{c.description}</p>

            <div className={styles.heroActions}>
              <a className={styles.primaryCta} href="#download" data-product-event="hero_download_clicked">
                {c.download}
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <ProductFilmButton
                locale={locale}
                film={film}
                title={film.title}
                label={c.watch}
                className={styles.secondaryCta}
                analyticsMethod="launch-hero"
              />
            </div>

            <p className={styles.heroSupport}>{c.supporting}</p>
          </div>
        </section>

        {/* 02 · Quiet Cinema Film Stage */}
        <FilmTheater locale={locale} />

        {/* 03 · 4 Ultra-Clean Core Capability Spreads */}
        <CapabilitySpreads locale={locale} />

        {/* 04 · Calm Trust Pause */}
        <section className={styles.trustSection} id="trust" aria-labelledby="trust-title">
          <div className={styles.trustInner}>
            <p className={styles.eyebrow}>{c.trust.eyebrow}</p>
            <h2 id="trust-title">{c.trust.title}</h2>

            <div className={styles.trustGrid}>
              {c.trust.items.map((item) => (
                <div key={item.num} className={styles.trustItem}>
                  <span>{item.num}</span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>

            <div className={styles.trustLinks}>
              <Link className={styles.inlineLink} href={`/${locale}/privacy`}>
                {c.trust.privacy}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <a className={styles.inlineLink} href={`${docHome}product`} target="_blank" rel="noopener noreferrer">
                {c.trust.philosophy}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 05 · Quiet Downloads */}
        <div className={styles.downloadsSection}>
          <ProductDesktopDownloads
            id="download"
            d={L.download}
            title={c.downloadTitle}
            desc={c.downloadDesc}
          />

          <div className={styles.otherWays}>
            <a className={styles.inlineLink} href="#mobile-download">
              {c.mobileDownload}
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            <a className={styles.inlineLink} href={LANDING_GITHUB_REPO} target="_blank" rel="noopener noreferrer">
              <Github size={15} aria-hidden="true" />
              GitHub
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <details className={styles.terminalDisclosure} id="terminal-install">
            <summary>
              <Terminal size={15} aria-hidden="true" />
              {L.download.terminalSectionTitle}
            </summary>
            <TerminalInstallCommands
              commands={[
                { label: L.download.terminalUnixLabel, value: L.download.terminalUnixCommand, method: "unix" },
                { label: L.download.terminalWindowsLabel, value: L.download.terminalWindowsCommand, method: "windows" },
              ]}
              copyLabel={L.download.terminalCopy}
              copiedLabel={L.download.terminalCopied}
            />
          </details>
        </div>

        <MobileDownloads d={L.download} locale={locale} />
      </main>

      <LandingFooter footer={L.footer} docsHref={docHome} locale={locale} />
    </div>
  );
}
