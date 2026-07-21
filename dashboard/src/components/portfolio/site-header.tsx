"use client";

import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n/language-provider";

export function SiteHeader() {
  const { t, toggleLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#home", label: t("navHome") },
    { href: "#about", label: t("navAbout") },
    { href: "#portfolio", label: t("navProjects") },
    { href: "#resume", label: t("navBlog") },
  ];

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 pt-4">
        <Link href="#home" className="relative h-10 w-[105px] shrink-0">
          <Image
            src="/assets/images/MyLogo.png"
            alt="Amro logo"
            fill
            className="object-contain"
            sizes="105px"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 rounded-full bg-white/5 px-1 py-1 ring-1 ring-white/10 backdrop-blur md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded-full bg-white/10 px-3 py-2 text-sm font-medium text-white/90 ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-white/15"
            aria-label={t("langToggleAria")}
          >
            {t("langToggle")}
          </button>

          <div className="hidden items-center gap-1 sm:flex">
            <a
              href="https://www.linkedin.com/in/amro-gamar-006185325/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/90 ring-1 ring-white/15 transition-colors hover:bg-white/15"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/Amr249"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/90 ring-1 ring-white/15 transition-colors hover:bg-white/15"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15 backdrop-blur md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="h-5 w-5 text-white/90" />
            ) : (
              <Menu className="h-5 w-5 text-white/90" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav className="pointer-events-auto mx-6 mt-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15 backdrop-blur md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
