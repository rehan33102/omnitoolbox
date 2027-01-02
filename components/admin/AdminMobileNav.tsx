"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DollarSign, Globe, LayoutDashboard, Newspaper, Settings, Users, Wrench, Image, History, HeartPulse, Megaphone, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/tools", label: "Tools", icon: Wrench },
  { href: "/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/admin/media", label: "Media", icon: Image },
  { href: "/admin/analytics/visitors", label: "Analytics", icon: BarChart3 },
  { href: "/admin/monetization", label: "Ads", icon: DollarSign },
  { href: "/admin/engagement", label: "Engage", icon: Megaphone },
  { href: "/admin/seo", label: "SEO", icon: Globe },
  { href: "/admin/activity", label: "Activity", icon: History },
  { href: "/admin/health", label: "Health", icon: HeartPulse },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

/**
 * Mobile-only admin navigation. The desktop sidebar is hidden on phones
 * (hidden md:block), so without this there is NO way to reach the
 * Tools/Blog/Settings pages on mobile — the exact bug the user reported.
 */
export default function AdminMobileNav() {
  const pathname = usePathname();
  return (
    <>
    <nav className="md:hidden mb-5 -mx-1 px-1 overflow-x-auto" aria-label="Admin sections">
      <div className="flex gap-2 min-w-max pb-1">
        {LINKS.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition",
                active
                  ? "bg-brand-600/25 text-white ring-1 ring-brand-500/40"
                  : "bg-white/[0.04] text-zinc-400 ring-1 ring-white/10 active:bg-white/10"
              )}
            >
              <l.icon size={15} />
              {l.label}
            </Link>
          );
        })}
      </div>
    </nav>
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-zinc-950/95 backdrop-blur border-t border-white/10" aria-label="Admin app navigation">
      <div className="grid grid-cols-5">
        {LINKS.filter(l=>["/admin","/admin/users","/admin/tools","/admin/analytics/visitors","/admin/settings"].includes(l.href)).map(l=>(
          <Link key={l.href} href={l.href} className={cn("flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium", pathname===l.href?"text-brand-400":"text-zinc-400")}>
            <l.icon size={20}/>{l.label}
          </Link>))}
      </div>
    </nav>
    <div className="md:hidden h-16" />
    </>
  );
}
