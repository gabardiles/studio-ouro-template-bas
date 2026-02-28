"use client";

/**
 * Sticky header – logo/brand name, nav anchors, subpage dropdowns, CTA.
 * Hides on scroll down, reappears on scroll up. All content from client.config.ts.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";
import { client } from "../../client.config";
import { getPrimaryCtaHref } from "@/lib/cta";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      setHidden(y > 80 && y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        hidden && !open ? "-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "bg-white/95 shadow-md backdrop-blur supports-[backdrop-filter]:bg-white/80"
          : "bg-white"
      }`}
      id="toppen"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-zinc-900">
          {client.brand.logo ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- logo may be SVG or external URL */}
              <img
                src={client.brand.logo}
                alt={client.brand.name}
                className="h-8 w-auto"
              />
            </>
          ) : (
            <span className="font-display font-bold text-xl">
              {client.brand.name}
            </span>
          )}
        </Link>

        {/* ── Desktop nav ─────────────────────────────── */}
        <nav className="hidden items-center gap-7 lg:flex">
          <Link
            href="/#tjanster"
            className="text-[15px] font-medium text-zinc-500 transition-colors hover:text-zinc-900"
            onClick={() => isHome && scrollToId("tjanster")}
          >
            Tjänster
          </Link>
          <Link
            href="/#om-oss"
            className="text-[15px] font-medium text-zinc-500 transition-colors hover:text-zinc-900"
            onClick={() => isHome && scrollToId("om-oss")}
          >
            Om oss
          </Link>
          <Link
            href="/#referenser"
            className="text-[15px] font-medium text-zinc-500 transition-colors hover:text-zinc-900"
            onClick={() => isHome && scrollToId("referenser")}
          >
            Referenser
          </Link>
          <Link
            href="/#faq"
            className="text-[15px] font-medium text-zinc-500 transition-colors hover:text-zinc-900"
            onClick={() => isHome && scrollToId("faq")}
          >
            FAQ
          </Link>
          <Link
            href="/#kontakt"
            className="text-[15px] font-medium text-zinc-500 transition-colors hover:text-zinc-900"
            onClick={() => isHome && scrollToId("kontakt")}
          >
            Kontakt
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={getPrimaryCtaHref()}
            className="hidden items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 lg:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {client.hero.cta.primary.text}
          </a>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md text-zinc-600 transition hover:bg-zinc-100 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Meny"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* ── Mobile nav ─────────────────────────────── */}
      {open && (
        <div className="border-t border-zinc-100 bg-white px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link
              href="/#tjanster"
              className="rounded-md px-3 py-3 text-[15px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              onClick={() => {
                setOpen(false);
                if (isHome) scrollToId("tjanster");
              }}
            >
              Tjänster
            </Link>
            <Link
              href="/#om-oss"
              className="rounded-md px-3 py-3 text-[15px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              onClick={() => {
                setOpen(false);
                if (isHome) scrollToId("om-oss");
              }}
            >
              Om oss
            </Link>
            <Link
              href="/#referenser"
              className="rounded-md px-3 py-3 text-[15px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              onClick={() => {
                setOpen(false);
                if (isHome) scrollToId("referenser");
              }}
            >
              Referenser
            </Link>
            <Link
              href="/#faq"
              className="rounded-md px-3 py-3 text-[15px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              onClick={() => {
                setOpen(false);
                if (isHome) scrollToId("faq");
              }}
            >
              FAQ
            </Link>
            <Link
              href="/#kontakt"
              className="rounded-md px-3 py-3 text-[15px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
              onClick={() => {
                setOpen(false);
                if (isHome) scrollToId("kontakt");
              }}
            >
              Kontakt
            </Link>
          </nav>
          <a
            href={getPrimaryCtaHref()}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            <Phone className="h-4 w-4" />
            {client.hero.cta.primary.text}
          </a>
        </div>
      )}
    </header>
  );
}
