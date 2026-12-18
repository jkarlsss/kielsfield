import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { AppShell, Art, ModeCard, PresetCard, SectionHeading } from "@/components/openstudio";
import { Button } from "@/components/ui/button";

const spotlights = [
  { title: "AURORA 2.0 IS HERE", detail: "Cinematic 1080p video with native audio, from a single prompt.", variant: "aurora", action: "Try now" },
  { title: "START AND END FRAMES", detail: "Pin the first and last shot, and let the model direct what happens between.", variant: "sunset" },
  { title: "250+ CAMERA PRESETS", detail: "Dolly zooms, FPV drones and bullet time, applied in one click.", variant: "ocean" },
];
const trending = [
  ["Dolly Zoom", "sand"], ["Neon City", "neon"], ["FPV Drone", "sky"], ["Bullet Time", "emerald"], ["360 Orbit", "ember"], ["Handheld", "violet"],
] as const;

export default function Home() {
  return (
    <AppShell>
      <main className="w-full px-2.5 pb-16 pt-5 sm:px-4 sm:pt-7">
        <section className="grid gap-4 md:grid-cols-3">
          {spotlights.map((spotlight) => (
            <article key={spotlight.title} className="group min-w-0">
              <Link href="/video" className="relative block overflow-hidden rounded-[19px] border border-white/[0.07]">
                <Art variant={spotlight.variant} className="aspect-[2.2] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                {spotlight.action && <Button size="sm" className="absolute bottom-4 left-4 rounded-lg bg-[#caff10] px-4 font-semibold text-[#15190b] hover:bg-[#dcff60]">{spotlight.action}<ArrowRight data-icon="inline-end" /></Button>}
              </Link>
              <h2 className="mt-3.5 text-[12px] font-semibold tracking-wide">{spotlight.title}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#969ca4]">{spotlight.detail}</p>
            </article>
          ))}
        </section>

        <section className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <ModeCard icon="video" title="Create video" description="Turn a prompt or image into video" badge="NEW" />
          <ModeCard icon="edit" title="Edit video" description="Restyle, extend or swap elements" />
          <ModeCard icon="image" title="Image" description="Generate stills to use as frames" />
          <ModeCard icon="audio" title="Audio" description="Add voice, music and sound effects" />
        </section>

        <section className="mt-6">
          <SectionHeading title="Trending presets" />
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
            {trending.map(([name, variant]) => <Link key={name} href={`/video/presets?preset=${encodeURIComponent(name)}`} className="block min-w-0"><PresetCard name={name} variant={variant} className="aspect-[0.78] w-full" /></Link>)}
          </div>
        </section>

        <section className="mt-12 overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#111315]">
          <div className="grid items-center gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_0.8fr] lg:p-12">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#caff10]/20 bg-[#caff10]/[0.08] px-3 py-1.5 text-[11px] font-medium text-[#d5ff55]"><Sparkles className="size-3.5" /> Your next idea starts here</div>
              <h2 className="text-3xl font-semibold leading-tight tracking-[-0.05em] sm:text-4xl">From a spark to a scene.</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#979da5]">Create cinematic videos with camera moves, atmosphere and sound in a single creative flow.</p>
              <Button render={<Link href="/video" />} nativeButton={false} className="mt-6 rounded-xl bg-[#caff10] px-5 font-semibold text-[#15190b] hover:bg-[#ddff66]">Open video studio<ArrowRight data-icon="inline-end" /></Button>
            </div>
            <div className="relative h-48 overflow-hidden rounded-2xl border border-white/[0.08] sm:h-60">
              <Art variant="aurora" className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#111315]/30 via-transparent to-[#111315]/15" />
              <div className="absolute bottom-4 left-4 rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-[10px] text-white/80 backdrop-blur">AURORA 2.0 <span className="mx-1 text-white/40">·</span> 1080P</div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/[0.06] px-5 py-5 text-center text-[11px] text-[#70767e]">OpenStudio <span className="mx-2">·</span> Create without limits</footer>
    </AppShell>
  );
}
