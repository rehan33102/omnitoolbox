"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { useBranding } from "@/hooks/useBranding";
import { cn } from "@/lib/utils";
import Drawer from "@/components/ui/Drawer";
import ThemeToggle from "@/components/ui/ThemeToggle";
import SmartSearch from "@/components/home/SmartSearch";
import LogoMark from "@/components/layout/LogoMark";
import ProfileMenu from "@/components/layout/ProfileMenu";
import ToolIcon from "@/components/ui/ToolIcon";
import type { Tool } from "@/types";

export default function Header() {
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  const [tools, setTools] = useState<Tool[]>([]);
  const { settings } = useSiteSettings();
  const { branding } = useBranding();

  // Branding (Supabase KV) wins; local site settings remain the fallback.
  const siteName = branding.siteName || settings.logoText;

  // Lazy-load the tool list for the smart search dropdown (small payload, cached).
  useEffect(() => {
    fetch("/api/tools")
      .then((r) => r.json())
      .then((j) => setTools(j.tools ?? []))
      .catch(() => {});
  }, []);

  return (
    <header id="site-header" className="sticky top-0 z-50 glass-strong border-b border-black/10 dark:border-white/10" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <div className="container flex h-16 items-center gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <span className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
            {branding.logoUrl ? (
              <img
                src={branding.logoUrl}
                className="h-10 w-10 rounded-xl object-cover"
                alt="logo"
              />
            ) : (
              <LogoMark size={42} />
            )}
          </span>
          <span
            className="brand-name"
            style={
              branding.accentColor
                ? {
                    backgroundImage: `linear-gradient(100deg, ${branding.accentColor} 0%, color-mix(in srgb, ${branding.accentColor} 55%, #22d3ee) 100%)`,
                  }
                : undefined
            }
          >
            {siteName}
          </span>
        </Link>

        {/* Nike-style clean nav: text only, underline on hover, with tool dropdowns */}
        <nav className="hidden xl:flex items-center gap-7 ml-10">
          {NAV_LINKS.slice(0, 6).map((l) => {
            const active = pathname === l.href;
            // Map nav links to tool categories for hover dropdowns
            const categoryMap: Record<string, string> = {
              "/media-tools": "image",
              "/pdf-tools": "pdf",
              "/social-tools": "social",
              "/web-tools": "web",
              "/tools/ai-prompt-studio": "ai",
              "/ai-voiceover": "ai",
            };
            const cat = categoryMap[l.href];
            const catTools = cat ? tools.filter((t) => t.category === cat).slice(0, 8) : [];

            return (
              <div key={l.href} className="relative group">
                <Link
                  href={l.href}
                  className={cn(
                    "relative text-[15px] font-medium tracking-tight transition-colors whitespace-nowrap py-1 block",
                    "after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-current after:transition-all after:duration-200",
                    active
                      ? "text-zinc-900 dark:text-white after:w-full"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white after:w-0 group-hover:after:w-full"
                  )}
                >
                  {l.label}
                </Link>
                {/* Hover dropdown with tools in this category */}
                {catTools.length > 0 && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl p-2 min-w-[260px]">
                      <Link
                        href={l.href}
                        className="block px-4 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                      >
                        View all {l.label} →
                      </Link>
                      <div className="border-t border-black/5 dark:border-white/5 mt-1 pt-1">
                        {catTools.map((t) => (
                          <Link
                            key={t.slug}
                            href={t.href || `/tools/${t.slug}`}
                            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-colors text-zinc-600 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white"
                          >
                            <ToolIcon name={t.icon} size={16} />
                            <span className="truncate">{t.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {/* "More" dropdown for remaining links */}
          <div className="relative group">
            <button className="relative text-[15px] font-medium tracking-tight text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors whitespace-nowrap py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-current group-hover:after:w-full after:transition-all after:duration-200">
              More
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="bg-white dark:bg-zinc-900 border border-black/10 dark:border-white/10 rounded-2xl shadow-2xl p-2 min-w-[220px]">
                {NAV_LINKS.slice(6).map((l) => {
                  const active = pathname === l.href;
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      className={cn(
                        "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap",
                        active
                          ? "bg-black/5 dark:bg-white/10 text-zinc-900 dark:text-white"
                          : "text-zinc-600 dark:text-zinc-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white"
                      )}
                    >
                      <ToolIcon name={l.icon} size={16} />
                      {l.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:block w-48 focus-within:w-72 transition-[width] duration-300">
            <SmartSearch tools={tools} variant="compact" />
          </div>
          <ThemeToggle />
          <ProfileMenu />
          <button
            aria-label="Open menu"
            onClick={() => setDrawer(true)}
            className="xl:hidden p-2.5 rounded-xl glass hover:bg-black/5 dark:hover:bg-white/10 transition"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      <Drawer open={drawer} onClose={() => setDrawer(false)} title={settings.siteName}>
        {/* Mobile-style premium tools grid — all visible, no scroll */}
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 mb-4 px-1">
          All Tools
        </p>
        <div className="grid grid-cols-4 gap-2.5">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setDrawer(false)}
              className={cn(
                "group flex flex-col items-center gap-2 p-3.5 rounded-2xl transition-all duration-200 text-center",
                pathname === l.href
                  ? "bg-gradient-to-br from-brand-600/20 to-accent-500/10 border border-brand-500/30"
                  : "bg-black/[0.03] dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:bg-black/[0.06] dark:hover:bg-white/[0.08] hover:scale-[1.04] active:scale-[0.97]"
              )}
            >
              <span className={cn(
                "grid size-11 place-items-center rounded-2xl transition-transform duration-200 group-hover:scale-110",
                pathname === l.href
                  ? "bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg"
                  : "bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-700 dark:to-zinc-800 text-zinc-700 dark:text-zinc-200 shadow-sm"
              )}>
                <ToolIcon name={l.icon} size={20} />
              </span>
              <span className={cn(
                "text-[11px] font-semibold leading-tight",
                pathname === l.href ? "text-zinc-900 dark:text-white" : "text-zinc-700 dark:text-zinc-300"
              )}>
                {l.label}
              </span>
            </Link>
          ))}
        </div>
      </Drawer>
    </header>
  );
}
