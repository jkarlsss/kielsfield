import Link from "next/link";
import {
  AudioLines,
  Check,
  ChevronDown,
  ChevronRight,
  Film,
  Folder,
  Image as ImageIcon,
  Menu,
  Search,
  Video,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const navItems = [
  { href: "/", label: "Explore" },
  { href: "/video", label: "Video" },
  { href: "/video", label: "Image" },
  { href: "/video", label: "Audio" },
];

export function SiteHeader({ active = "Explore" }: { active?: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#090a0b]/95 backdrop-blur-xl">
      <div className="flex h-[62px] w-full items-center gap-5 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="OpenStudio home">
          <span className="grid size-8 place-items-center rounded-[10px] bg-white text-[#111]">
            <span className="size-3 rounded-full border-2 border-[#111]" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight">OpenStudio</span>
        </Link>
        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={active === item.label ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-2 text-[13px] transition-colors",
                active === item.label ? "bg-[#222427] text-white" : "text-[#a2a6ad] hover:bg-white/[0.06] hover:text-white",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden w-[220px] md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#777d86]" />
            <Input aria-label="Search" placeholder="Search" className="h-9 border-white/[0.08] bg-[#151719] pl-9 text-[12px] placeholder:text-[#777d86]" />
            <kbd className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded border border-white/10 px-1 text-[8px] text-[#89909a]">⌘ K</kbd>
          </div>
          <Button variant="outline" size="sm" className="border-white/[0.1] bg-[#151719] text-[#eceef0] hover:bg-[#202326]">
            <Folder data-icon="inline-start" className="text-[#c8ff18]" />
            <span className="hidden sm:inline">Assets</span>
          </Button>
          <span className="size-7 rounded-full border-2 border-[#d5ff21] bg-[#c9f524] shadow-[0_0_16px_rgba(201,245,36,.22)]" aria-label="Account" />
          <Button variant="ghost" size="icon-sm" className="sm:hidden" aria-label="Open menu"><Menu /></Button>
        </div>
      </div>
    </header>
  );
}

export function AppShell({ children, active = "Explore" }: { children: ReactNode; active?: string }) {
  return (
    <div className="min-h-screen bg-[#090a0b] font-sans text-white">
      <SiteHeader active={active} />
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="flex items-end justify-between gap-5">
      <div>
        {eyebrow && <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#b9ec16]">{eyebrow}</p>}
        <h2 className="text-xs font-bold uppercase tracking-wide">{title}</h2>
        {description && <p className="mt-1.5 text-sm text-[#8e949c]">{description}</p>}
      </div>
      <Link href="/video/presets" className="hidden items-center gap-1 text-xs text-[#c0c5cb] transition-colors hover:text-white sm:flex">
        View all <ChevronRight className="size-4" />
      </Link>
    </div>
  );
}

export function Art({ variant, className = "" }: { variant: string; className?: string }) {
  return <div className={`art art-${variant} ${className}`} aria-hidden="true" />;
}

export function PresetCard({ name, variant, selected = false, compact = false, className = "" }: { name: string; variant: string; selected?: boolean; compact?: boolean; className?: string }) {
  return (
    <Card className={`preset-card group relative overflow-hidden rounded-[15px] border-white/[0.07] bg-[#141618] p-0 ${compact ? "min-w-[145px]" : ""} ${selected ? "ring-1 ring-[#caff12]" : ""} ${className}`}>
      <Art variant={variant} className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />
      {selected && <span className="absolute right-3 top-3 grid size-6 place-items-center rounded-full bg-[#c9ff13] text-[#151710]"><Check className="size-3.5" /></span>}
      <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-4">
        <span className="text-[12px] font-semibold uppercase tracking-wide text-white">{name}</span>
      </div>
    </Card>
  );
}

export function ModeCard({ icon, title, description, href = "/video", badge }: { icon: "video" | "edit" | "image" | "audio"; title: string; description: string; href?: string; badge?: string }) {
  const Icon = icon === "video" ? Video : icon === "image" ? ImageIcon : icon === "audio" ? AudioLines : Film;
  return (
    <Link href={href} className="group block">
      <Card className="h-full rounded-2xl border-white/[0.08] bg-[#151719] p-4 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-[#c9ff13]/45 group-hover:bg-[#191c1f] sm:p-5">
        <div className="mb-6 flex items-start justify-between">
          <span className="grid size-9 place-items-center rounded-xl bg-[#202326] text-[#c9ff13]"><Icon className="size-[18px]" /></span>
          {badge && <Badge className="border-0 bg-[#d0ff24] text-[9px] font-bold text-[#161a0c]">{badge}</Badge>}
        </div>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-[#858b93]">{description}</p>
      </Card>
    </Link>
  );
}

export function ModelSelect({ model = "Aurora 2.0" }: { model?: string }) {
  return (
    <div className="flex h-12 items-center justify-between rounded-xl border border-white/[0.08] bg-[#151719] px-3.5">
      <div><p className="text-xs text-[#858b93]">Model</p><p className="text-base font-medium">{model}</p></div>
      <ChevronDown className="size-5 text-[#9298a1]" />
    </div>
  );
}

export function ParameterPill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("rounded-md border border-white/[0.08] bg-[#1a1c1f] px-2.5 py-1 text-[11px] font-medium text-[#d4d7dc]", className)}>{children}</span>;
}

export function QuietLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-[#9ba1aa] transition-colors hover:bg-white/[0.06] hover:text-white">{children}</Link>;
}

export function FeatureLabel({ children }: { children: ReactNode }) {
  return <div className="flex items-center gap-2 text-[11px] text-[#a2a7af]">{children}</div>;
}

export { AudioLines, Film, Folder, ImageIcon, Search, Video };

