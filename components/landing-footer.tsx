import { XopcLogoMark } from "@/components/xopc-logo-mark";
import type { Messages } from "@/lib/i18n/messages";
import {
  LANDING_GITHUB_ISSUES,
  LANDING_GITHUB_LICENSE,
  LANDING_GITHUB_REPO,
} from "@/lib/landing-urls";

type Props = {
  footer: Messages["landing"]["footer"];
  docsHref: string;
  locale: "zh" | "en";
};

export function LandingFooter({ footer, docsHref, locale }: Props) {
  const year = new Date().getFullYear();
  const zh = locale === "zh";

  return (
    <footer>
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <div className="footer-logo" aria-label="xopc">
            <XopcLogoMark />
          </div>
          <p className="footer-tagline">
            {zh
              ? "开源、本地优先的个人 AI 助理。核心状态留在 ~/.xopc/，助你把时间留给自己在意的事。"
              : "Open-source, local-first personal AI assistant. Core state stays in ~/.xopc/, built to return time to what matters."}
          </p>
          <div className="footer-meta-pills">
            <span className="footer-meta-pill">MIT License</span>
            <span className="footer-meta-pill">Local-First</span>
            <span className="footer-meta-pill">~/.xopc/</span>
          </div>
        </div>

        <div className="footer-link-groups">
          <section className="footer-link-group" aria-label={zh ? "产品" : "Product"}>
            <h2>{zh ? "产品" : "Product"}</h2>
            <ul className="footer-links">
              <li><a href={`/${locale}#capabilities`}>{zh ? "核心能力" : "Capabilities"}</a></li>
              <li><a href={`/${locale}/ada`}>Ada</a></li>
              <li><a href={`/${locale}#ecosystem`}>{zh ? "全端与生态" : "Ecosystem"}</a></li>
              <li><a href={`/${locale}#download`}>{zh ? "桌面端下载" : "Desktop download"}</a></li>
              <li><a href={`/${locale}#mobile-download`}>{footer.mobileApp}</a></li>
            </ul>
          </section>

          <section className="footer-link-group" aria-label={zh ? "开发者与开源" : "Developers"}>
            <h2>{zh ? "开发者与开源" : "Developers"}</h2>
            <ul className="footer-links">
              <li><a href={docsHref} target="_blank" rel="noopener noreferrer">{footer.docs}</a></li>
              <li><a href={LANDING_GITHUB_REPO} target="_blank" rel="noopener noreferrer">{footer.github}</a></li>
              <li><a href={LANDING_GITHUB_ISSUES} target="_blank" rel="noopener noreferrer">{footer.issues}</a></li>
              <li><a href={LANDING_GITHUB_LICENSE} target="_blank" rel="noopener noreferrer">{footer.license}</a></li>
            </ul>
          </section>

          <section className="footer-link-group" aria-label={zh ? "支持与协议" : "Support & Legal"}>
            <h2>{zh ? "支持与协议" : "Support & Legal"}</h2>
            <ul className="footer-links">
              <li><a href={`/${locale}/support`}>{footer.support}</a></li>
              <li><a href={`/${locale}/privacy`}>{footer.privacy}</a></li>
              <li><a href={`/${locale}/terms`}>{zh ? "鸿蒙测试用户协议" : "HarmonyOS test terms"}</a></li>
            </ul>
          </section>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-copy">{footer.copyright.replace("{year}", String(year))}</div>
        <div className="footer-copy">
          {zh ? "macOS · Windows · Linux · iOS · Android · 鸿蒙" : "macOS · Windows · Linux · iOS · Android · HarmonyOS"}
        </div>
      </div>
    </footer>
  );
}
