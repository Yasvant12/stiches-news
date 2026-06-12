'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "TECHNOLOGY", href: "/tech" },
  { label: "BUSINESS", href: "/business" },
  { label: "SPORTS", href: "/sports" },
  { label: "POLITICS", href: "/politics" },
  { label: "CULTURE", href: "/culture" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4 border-b border-white/5">
          <div className="flex flex-1 items-center gap-4">
            <div className="hidden md:flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-200 shadow-inner shadow-slate-950/50">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 21l-4.35-4.35" /><circle cx="11" cy="11" r="6" /></svg>
              <input type="text" placeholder="Search news..." className="w-56 border-0 bg-transparent text-sm text-white outline-none placeholder:text-slate-400" />
            </div>
          </div>

          <Link href="/" className="text-center text-3xl font-black tracking-tighter text-rose-500 hover:text-rose-400">NewsStitch</Link>

          <div className="flex flex-1 items-center justify-end gap-3">
            <button className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-100 hover:bg-white/10 md:inline-flex">Notifications</button>
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-slate-100">
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-rose-500 to-amber-400" />
              <div className="hidden text-right text-xs md:block">
                <p className="font-semibold">Alex Thompson</p>
                <p className="text-slate-300">Premium Member</p>
              </div>
            </div>
            <button className="md:hidden rounded-full border border-white/10 bg-white/5 p-2 text-slate-100" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">☰</button>
          </div>
        </div>

        <nav className="hidden h-12 items-center justify-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-bold uppercase tracking-[0.25em] transition-colors ${
                  isActive ? "text-rose-300 border-b-2 border-rose-400 pb-1" : "text-slate-300 hover:text-rose-300"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {menuOpen && (
        <div className="border-t border-white/5 bg-slate-950 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-2 text-sm ${isActive ? "bg-rose-500/10 text-rose-200" : "text-slate-200 hover:bg-white/5"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
