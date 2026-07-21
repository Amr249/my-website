"use client";

import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-provider";
import type { Company } from "@/db/schema";

type HeroSectionProps = {
  companies: Pick<Company, "id" | "name" | "logoUrl" | "website">[];
};

export function HeroSection({ companies }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative isolate min-h-screen w-full overflow-hidden"
    >
      <Image
        src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2400&q=80"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 ring-1 ring-black/30"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-16 pt-28 sm:pt-32 lg:pt-40">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full bg-white/10 px-2.5 py-2 ring-1 ring-white/15 backdrop-blur animate-fade-slide-in-1">
            <span className="inline-flex items-center rounded-full bg-white/90 px-2 py-0.5 text-xs font-medium text-neutral-900">
              {t("heroBadgeLabel")}
            </span>
            <span className="text-sm font-medium text-white/90">
              {t("heroBadgeText")}
            </span>
          </div>

          <h1 className="font-instrument-serif text-4xl font-normal leading-tight tracking-tight text-white animate-fade-slide-in-2 sm:text-5xl md:text-6xl lg:text-7xl">
            {t("heroTitleLine1")}
            <br className="hidden sm:block" /> {t("heroTitleLine2")}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-white/80 animate-fade-slide-in-3 sm:text-lg">
            {t("heroDescription")}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 animate-fade-slide-in-4 sm:flex-row sm:gap-4">
            <a
              href="mailto:amrogamaraldwlah@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm font-medium text-white ring-1 ring-white/15 transition-colors hover:bg-white/15"
            >
              {t("downloadCv")}
              <Download className="h-4 w-4" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-transparent px-5 py-3 text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              {t("seeProjects")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mx-auto mt-20 w-full max-w-5xl">
          <p className="text-center text-sm text-white/70 animate-fade-slide-in-1">
            {t("companies")}
          </p>
          {companies.length === 0 ? (
            <p className="mt-6 text-center text-sm text-white/50">
              {t("companiesEmpty")}
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-4 sm:grid-cols-3 md:grid-cols-5 animate-fade-slide-in-2">
              {companies.map((company) => (
                <a
                  key={company.id}
                  href={company.website || "#"}
                  className="relative inline-flex h-9 w-[120px] items-center justify-center opacity-80 transition-opacity hover:opacity-100"
                  target={company.website ? "_blank" : undefined}
                  rel={company.website ? "noopener noreferrer" : undefined}
                >
                  {company.logoUrl ? (
                    <Image
                      src={company.logoUrl}
                      alt={company.name}
                      width={120}
                      height={36}
                      className="max-h-9 w-auto object-contain brightness-0 invert"
                    />
                  ) : (
                    <span className="text-xs text-white/60">{company.name}</span>
                  )}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
