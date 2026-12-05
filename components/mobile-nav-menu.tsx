"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Cpu, Download, Github, Home, Layers, Menu, ShieldCheck, Sparkles, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { AnimatedRouteLink } from "@/components/animated-route-link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { XopcLogoMark } from "@/components/xopc-logo-mark";
import { docBaseUrl, type Locale } from "@/lib/i18n/config";
import type { Messages } from "@/lib/i18n/messages";
import { LANDING_GITHUB_REPO } from "@/lib/landing-urls";

const menuCopy = {
  zh: {
    open: "打开导航菜单",
    close: "关闭导航菜单",
    title: "浏览 xopc",
    home: "xopc 首页",
    capabilities: "核心能力",
    ada: "Ada · 个人 Agent",
    ecosystem: "全端与生态",
    trust: "信任与安全",
    docs: "使用文档",
    download: "下载 xopc",
    github: "在 GitHub 查看源码",
  },
  en: {
    open: "Open navigation menu",
    close: "Close navigation menu",
    title: "Explore xopc",
    home: "xopc Home",
    capabilities: "Capabilities",
    ada: "Ada · Personal Agent",
    ecosystem: "Ecosystem",
    trust: "Trust & Privacy",
    docs: "Documentation",
    download: "Download xopc",
    github: "View source on GitHub",
  },
} as const;

export function MobileNavMenu({
  locale,
  header,
}: {
  locale: Locale;
  header: Messages["header"];
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const text = menuCopy[locale];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => setOpen(false);
  const home = `/${locale}`;

  return (
    <div className="mobile-nav-menu">
      <button
        className="mobile-nav-trigger"
        type="button"
        aria-label={text.open}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu strokeWidth={1.8} aria-hidden />
      </button>
      <dialog
        ref={dialogRef}
        className="mobile-nav-dialog"
        aria-label={text.title}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="mobile-nav-panel">
          <header className="mobile-nav-panel-head">
            <Link href={home} className="mobile-nav-brand" onClick={close}>
              <XopcLogoMark />
              <span><strong>xopc</strong></span>
            </Link>
            <button type="button" aria-label={text.close} onClick={close}>
              <X aria-hidden />
            </button>
          </header>

          <div className="mobile-nav-links">
            <AnimatedRouteLink
              href={home}
              className={pathname === home ? "is-active" : undefined}
              aria-current={pathname === home ? "page" : undefined}
              onClick={close}
            >
              <Home strokeWidth={1.7} aria-hidden />
              <span><strong>{text.home}</strong></span>
            </AnimatedRouteLink>
            <Link href={`${home}#capabilities`} onClick={close}>
              <Layers strokeWidth={1.7} aria-hidden />
              <span><strong>{text.capabilities}</strong></span>
            </Link>
            <AnimatedRouteLink
              href={`${home}/ada`}
              className={pathname === `${home}/ada` ? "is-active" : undefined}
              aria-current={pathname === `${home}/ada` ? "page" : undefined}
              onClick={close}
            >
              <Sparkles strokeWidth={1.7} aria-hidden />
              <span><strong>{text.ada}</strong></span>
            </AnimatedRouteLink>
            <Link href={`${home}#ecosystem`} onClick={close}>
              <Cpu strokeWidth={1.7} aria-hidden />
              <span><strong>{text.ecosystem}</strong></span>
            </Link>
            <Link href={`${home}#trust`} onClick={close}>
              <ShieldCheck strokeWidth={1.7} aria-hidden />
              <span><strong>{text.trust}</strong></span>
            </Link>
            <a href={docBaseUrl(locale)} target="_blank" rel="noopener noreferrer" onClick={close}>
              <BookOpen strokeWidth={1.7} aria-hidden />
              <span><strong>{text.docs}</strong></span>
            </a>
          </div>

          <div className="mobile-nav-panel-footer">
            <div className="mobile-nav-preferences">
              <span>{locale === "zh" ? "语言与外观" : "Language & appearance"}</span>
              <div>
                <LocaleSwitcher
                  locale={locale}
                  labelZh={header.langZh}
                  labelEn={header.langEn}
                  chooseLanguageLabel={header.chooseLanguage}
                  variant="landing"
                />
                <ThemeToggle
                  variant="pill"
                  ariaLight={header.themeLight}
                  ariaDark={header.themeDark}
                  ariaToggle={header.themeToggle}
                />
              </div>
            </div>
            <Link
              className="mobile-nav-download"
              href={`${home}#download`}
              onClick={close}
              data-product-event="nav_download_clicked"
              data-product-method="mobile-menu"
            >
              <Download aria-hidden />
              {text.download}
            </Link>
            <a
              className="mobile-nav-github"
              href={LANDING_GITHUB_REPO}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              <Github aria-hidden />
              {text.github}
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
