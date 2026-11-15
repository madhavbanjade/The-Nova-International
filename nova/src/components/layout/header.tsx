"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { Button } from "../ui/button";

const links = [
  { label: "Home", href: "/" },
  { label: "For Companies", href: "/companies" },
  { label: "For Job Seekers", href: "/job-seekers" },
  { label: "Philosophy", href: "/philosophy" },
  { label: "Company Profile", href: "/company" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white text-slate-700 shadow-sm">
      <div className="hidden bg-blue text-white md:block">
        <div className="container mx-auto flex h-[34px] items-center justify-between px-5">
          <p className="text-[11px] font-semibold">
            Foreign talent recruitment &amp; settlement support in Oyama, Tochigi
          </p>
          <div className="flex items-center gap-3">
            <a href="tel:+81285425589" className="flex items-center gap-1.5 text-xs font-bold">
              <Phone aria-hidden="true" className="h-3.5 w-3.5" />
              0285-42-5589
            </a>
            <span className="text-[9px] font-medium text-blue-100">Mon–Sat 8:00–17:00</span>
          </div>
        </div>
      </div>

      <div className="border-t-[5px] border-blue">
        <div className="container mx-auto flex min-h-[68px] items-center justify-between px-5">
          <Link href="/" aria-label="Nova International home" className="block h-[46px] w-[210px] shrink-0">
            <Image
              src="/logo-header.png"
              alt="Nova International 株式会社"
              width={1627}
              height={356}
              priority
              className="h-full w-full object-contain"
            />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {links.map(({ label, href }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`relative flex h-[68px] items-center text-[12px] font-semibold transition-colors hover:text-blue ${active ? "text-blue after:absolute after:bottom-[14px] after:left-0 after:h-[2px] after:w-full after:bg-green" : "text-slate-600"}`}
                >
                  {label}
                </Link>
              );
            })}
            <div className="flex items-center gap-2 text-[11px]">
              <span className="font-bold text-blue">EN</span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-400">日本語</span>
            </div>
            <Button
              render={<Link href="/contact" />}
              variant="green"
              size="sm"
              className="gap-4 rounded-md px-5 text-sm font-bold"
            >
              Contact <ArrowRight aria-hidden="true" />
            </Button>
          </nav>

          <div className="flex items-center gap-4 lg:hidden">
            <div className="flex items-center gap-2 text-[11px]">
              <span className="font-bold text-blue">EN</span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-400">日本語</span>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="text-blue"
            >
              {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-slate-100 px-5 pb-6 pt-3 lg:hidden">
          {links.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-11 items-center border-b border-slate-200 text-[13px] font-medium ${active ? "text-blue" : "text-slate-600"}`}
              >
                {label}
              </Link>
            );
          })}
          <Button
            render={<Link href="/contact" onClick={() => setMenuOpen(false)} />}
            variant="green"
            className="mt-4 h-12 w-full gap-4 rounded-md text-sm font-bold"
          >
            Contact <ArrowRight aria-hidden="true" />
          </Button>
        </nav>
      )}
    </header>
  );
}
