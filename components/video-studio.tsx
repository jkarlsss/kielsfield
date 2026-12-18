"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowDownToLine,
  BookOpen,
  Copy,
  Download,
  Folder,
  Grid2X2,
  Heart,
  ImagePlus,
  List,
  Maximize2,
  MoreHorizontal,
  Pause,
  Play,
  Search,
  Share2,
  Volume2,
  WandSparkles,
  X,
} from "lucide-react";
import { AppShell, Art, ParameterPill, PresetCard } from "@/components/openstudio";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { VideoPromptPanel } from "@/components/video-prompt-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const presets = [
  ["General", "slate"], ["Dolly Zoom", "sand"], ["Neon City", "neon"], ["Crash Zoom", "slate"], ["FPV Drone", "sky"],
  ["In the Dark", "dark"], ["Bullet Time", "emerald"], ["360 Orbit", "ember"], ["CGI Breakdown", "silver"], ["Handheld", "violet"],
  ["Golden Hour", "gold"], ["Aerial Rise", "blue"], ["Slow Push In", "rose"], ["Studio Sweep", "slate"], ["Dreamscape", "lime"],
  ["Cinematic Pan", "sunset"], ["Deep Focus", "ocean"], ["Soft Motion", "sand"], ["Night Drive", "neon"], ["Wide Reveal", "sky"],
] as const;

type Workspace = "guide" | "presets" | "history";
type StudioMode = "create" | "edit";

function WorkspaceTabs({ workspace, selectedPreset }: { workspace: Workspace; selectedPreset: string }) {
  const presetQuery = `?preset=${encodeURIComponent(selectedPreset)}`;

  return (
    <div className="flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#141618] p-1">
      <Button render={<Link href={`/video/history${presetQuery}`} />} nativeButton={false} variant="ghost" size="xs" aria-current={workspace === "history" ? "page" : undefined} className={`h-6 gap-1.5 px-2 text-[10px] ${workspace === "history" ? "bg-[#25282b] text-white hover:bg-[#25282b]" : "text-[#a5abb3]"}`}>
        <Folder data-icon="inline-start" />History
      </Button>
      <Button render={<Link href={`/video${presetQuery}`} />} nativeButton={false} variant="ghost" size="xs" aria-current={workspace === "guide" ? "page" : undefined} className={`h-6 gap-1.5 px-2 text-[10px] ${workspace === "guide" ? "bg-[#25282b] text-white hover:bg-[#25282b]" : "text-[#a5abb3]"}`}>
        <BookOpen data-icon="inline-start" />How it works
      </Button>
    </div>
  );
}

const GUIDE_STEPS = [
  {
    title: "Add image",
    description: "Upload or generate an image to start your animation.",
    artwork: <div className="absolute inset-0 grid place-items-center"><div className="flex flex-col items-center gap-2 text-center"><ImagePlus className="size-5" /><span className="text-[11px] font-semibold uppercase">Upload image</span><span className="text-[9px] text-muted-foreground">or paste from clipboard</span></div><div className="art art-neon absolute -bottom-5 left-5 h-12 w-20 rotate-[-8deg] rounded-lg border border-primary" /></div>,
  },
  {
    title: "Choose preset",
    description: "Pick a preset to control your image movement.",
    artwork: <div className="flex h-full items-center justify-center gap-2 px-3"><div className="art art-slate h-[80px] flex-1 rounded-lg opacity-60"/><div className="art art-emerald h-[100px] flex-1 rounded-lg ring-1 ring-primary"/><div className="art art-dark h-[80px] flex-1 rounded-lg opacity-60"/></div>,
  },
  {
    title: "Get video",
    description: "Click generate to create your final animated video!",
    artwork: <div className="absolute inset-3 overflow-hidden rounded-lg border-2 border-white"><Art variant="neon" className="absolute inset-0"/><span className="absolute left-1/2 top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/60"><Play className="ml-0.5 size-3.5 fill-white"/></span></div>,
  },
] as const;

function GuideWorkspace() {
  return (
    <section aria-labelledby="guide-title" className="flex min-h-0 flex-1 flex-col overflow-y-auto rounded-xl border border-white/[0.07] bg-[#101113] px-5 py-4 sm:px-8 sm:py-6">
      <div className="mb-8 mt-3 max-w-3xl sm:mt-10">
        <h1 id="guide-title" className="text-2xl font-semibold uppercase tracking-[-0.04em] sm:text-[30px]">Make videos in one click</h1>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">250+ presets for camera control, framing and high-quality VFX — or use the general preset for manual control.</p>
      </div>
      <div className="grid items-stretch gap-4 sm:grid-cols-3">
        {GUIDE_STEPS.map(({ title, description, artwork }) => (
          <Card key={title} className="h-full min-w-0 gap-0 overflow-hidden rounded-xl border border-border bg-card p-0 shadow-none ring-0">
            <div className="relative h-40 shrink-0 overflow-hidden border-b border-border bg-background">{artwork}</div>
            <CardHeader className="gap-1 px-4 py-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-tight">{title}</CardTitle>
              <CardDescription className="text-xs leading-relaxed">{description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}

function PresetWorkspace({ selectedPreset, onClose, onSelect }: { selectedPreset: string; onClose: () => void; onSelect: (name: string) => void }) {
  const [query, setQuery] = useState("");
  const [model, setModel] = useState("Aurora 2.0");
  const filteredPresets = useMemo(() => presets.filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase())), [query]);
  const models = ["Aurora 2.0", "Aurora 2.0 Turbo", "Drift 1.5 Fast", "Drift 1.5", "Lumen Pro"];

  return (
    <section aria-label="Choose a video preset" className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/[0.07] bg-[#101113] p-2.5 sm:p-3">
      <div className="mb-2 flex shrink-0 flex-wrap items-center gap-2 border-b border-white/[0.07] pb-2">
        <div className="flex min-w-0 flex-1 items-center gap-4 overflow-x-auto text-[10px]">
          {models.map((item, index) => <button key={item} type="button" onClick={() => setModel(item)} className={`flex shrink-0 items-center gap-1 whitespace-nowrap pb-1 ${model === item ? "border-b-2 border-primary font-semibold text-white" : "text-muted-foreground hover:text-white"}`} aria-pressed={model === item}>{item}{index < 2 && <Badge className="h-3.5 border-0 bg-primary px-1 text-[8px] text-primary-foreground">NEW</Badge>}</button>)}
        </div>
        <div className="relative w-full sm:w-[185px]"><Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"/><Input aria-label="Search presets" placeholder="Search presets" value={query} onChange={(event) => setQuery(event.target.value)} className="h-8 border-white/[0.08] bg-[#151719] pl-8 text-[10px]"/></div>
        <Button type="button" variant="ghost" size="icon-xs" onClick={onClose} aria-label="Close presets"><X /></Button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {filteredPresets.length ? <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
          {filteredPresets.map(([name, variant]) => <button key={name} type="button" onClick={() => onSelect(name)} aria-label={`Select ${name} preset`} aria-pressed={name === selectedPreset} className="group relative min-h-[150px] overflow-hidden rounded-[15px] text-left outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-[180px]"><PresetCard name={name} variant={variant} selected={name === selectedPreset} className="h-full min-h-[150px] rounded-[15px] sm:min-h-[180px]"/></button>)}
        </div> : <div className="grid flex-1 place-items-center py-16 text-center text-xs text-muted-foreground">No presets match “{query}”.</div>}
      </div>
    </section>
  );
}

function GenerationPreview() {
  return (
    <div className="relative aspect-video overflow-hidden rounded-[11px] border border-white/[0.07] bg-[#17191b]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(196,228,67,0.12),transparent_55%),linear-gradient(135deg,#17191c,#141618_55%,#17191c)]" />
      <div className="absolute left-1/2 top-1/2 flex w-[min(65%,260px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
        <span className="mb-3 size-[27px] animate-spin rounded-full border-2 border-[#25282b] border-t-primary" />
        <h2 className="text-[11px] font-semibold uppercase">Generating your video</h2>
        <p className="mt-1 text-[9px] text-muted-foreground">Usually takes 1–2 minutes. You can keep creating.</p>
        <div className="mt-3 flex w-full items-center gap-2"><Progress value={42} className="flex-1 gap-0 [&_[data-slot=progress-track]]:h-[3px] [&_[data-slot=progress-track]]:bg-white/10 [&_[data-slot=progress-indicator]]:bg-primary"/><span className="text-[9px] font-semibold">42%</span></div>
        <Button type="button" variant="secondary" size="xs" className="mt-3 h-6 px-2.5 text-[9px]">Cancel</Button>
      </div>
    </div>
  );
}

function VideoDetailsDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(43);
  const prompt = "A lone sailboat drifts across a still bay at sunset, the sky fading from apricot to deep indigo. Slow aerial pull-back, soft haze on the horizon.";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/80 backdrop-blur-[2px]" />
        <Dialog.Viewport className="fixed inset-0 z-50 grid place-items-center p-0 sm:p-4">
          <Dialog.Popup className="grid h-dvh w-full max-w-none grid-rows-[minmax(0,1fr)_minmax(245px,38dvh)] overflow-hidden border border-white/[0.08] bg-[#0d0e10] shadow-2xl sm:h-[92dvh] sm:rounded-2xl md:grid-cols-[minmax(0,1fr)_320px] md:grid-rows-1">
            <section aria-label="Video preview" className="flex min-h-0 min-w-0 items-center justify-center bg-black p-3 sm:p-6">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#151719] shadow-xl">
                <Art variant="sunset" className="absolute inset-0" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 px-4 pb-4 pt-10 text-white">
                  <Button type="button" variant="ghost" size="icon-xs" onClick={() => setIsPlaying((value) => !value)} aria-label={isPlaying ? "Pause video" : "Play video"} className="text-white hover:bg-white/10 hover:text-white">
                    {isPlaying ? <Pause className="fill-white" /> : <Play className="fill-white" />}
                  </Button>
                  <span className="shrink-0 text-[10px] font-medium tabular-nums">0:03 / 0:07</span>
                  <input aria-label="Video progress" type="range" min="0" max="100" value={progress} onChange={(event) => setProgress(Number(event.target.value))} className="h-1 min-w-0 flex-1 cursor-pointer accent-white" />
                  <Button type="button" variant="ghost" size="icon-xs" aria-label="Volume" className="text-white hover:bg-white/10 hover:text-white"><Volume2 /></Button>
                  <Button type="button" variant="ghost" size="icon-xs" aria-label="Fullscreen" className="text-white hover:bg-white/10 hover:text-white"><Maximize2 /></Button>
                </div>
              </div>
            </section>

            <aside className="flex min-h-0 flex-col gap-3 overflow-y-auto border-t border-white/[0.08] bg-[#111315] p-3 sm:p-4 md:border-l md:border-t-0">
              <header className="flex items-center gap-3">
                <Avatar className="size-9 border border-primary/70 bg-primary">
                  <AvatarFallback className="bg-primary text-xs font-bold text-black">MK</AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <Dialog.Title className="truncate text-sm font-semibold text-white">mayaokafor</Dialog.Title>
                  <p className="text-[11px] text-muted-foreground">Author</p>
                </div>
                <Dialog.Close render={<Button type="button" variant="ghost" size="icon-sm" aria-label="Close video details" className="text-muted-foreground"><X /></Button>} />
              </header>

              <Card className="gap-2 rounded-xl border-white/[0.08] bg-[#17191c] p-3 shadow-none">
                <CardHeader className="flex flex-row items-center justify-between gap-2 p-0">
                  <CardTitle className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">Prompt</CardTitle>
                  <Button type="button" variant="ghost" size="xs" onClick={() => { void navigator.clipboard?.writeText(prompt); }} className="h-6 px-2 text-[10px] text-muted-foreground"><Copy data-icon="inline-start" />Copy</Button>
                </CardHeader>
                <CardContent className="p-0 text-xs leading-relaxed text-white/90">{prompt}</CardContent>
              </Card>

              <Card className="gap-0 rounded-xl border-white/[0.08] bg-[#17191c] p-3 shadow-none">
                <CardContent className="flex flex-col gap-2.5 p-0 text-xs">
                  {[["Model", "Drift 1.5"], ["Preset", "General"], ["Duration", "7.0s"], ["Resolution", "720p · 16:9"], ["Created", "Nov 26, 2026"]].map(([label, value], index) => (
                    <div key={label}>
                      {index > 0 && <Separator className="mb-2.5 bg-white/[0.07]" />}
                      <div className="flex items-center justify-between gap-3"><span className="text-muted-foreground">{label}</span><span className="text-right font-medium text-white">{value}</span></div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-2">
                <Button type="button" className="bg-primary text-primary-foreground hover:bg-primary/90"><WandSparkles data-icon="inline-start" />Recreate</Button>
                <Button type="button" variant="secondary"><ImagePlus data-icon="inline-start" />Reference</Button>
                <Button type="button" variant="secondary"><Download data-icon="inline-start" />Download</Button>
                <div className="flex gap-2">
                  <Button type="button" variant="secondary" size="icon" className="flex-1" aria-label="Like video"><Heart /></Button>
                  <Button type="button" variant="secondary" size="icon" className="flex-1" aria-label="Share video"><Share2 /></Button>
                  <Button type="button" variant="secondary" size="icon" className="flex-1" aria-label="More video options"><MoreHorizontal /></Button>
                </div>
              </div>
            </aside>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function HistoryWorkspace() {
  const [layout, setLayout] = useState<"list" | "grid">("list");
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  return (
    <section aria-label="Video history" className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-white/[0.07] bg-[#101113] p-2.5">
      <div className="flex min-h-[27px] flex-wrap items-center justify-between gap-2">
        <div className="text-[10px] text-muted-foreground">Recent generations</div>
        <div className="flex items-center gap-2 text-muted-foreground"><Maximize2 className="size-3"/><span className="relative h-[3px] w-16 rounded-full bg-white/15"><span className="absolute left-0 top-1/2 size-2 -translate-y-1/2 rounded-full bg-[#aab0b8]"/><span className="absolute right-0 top-1/2 size-2 -translate-y-1/2 rounded-full bg-white"/></span>
          <div className="flex items-center rounded-md bg-[#1a1c1f] p-0.5"><Button type="button" variant="ghost" size="xs" onClick={() => setLayout("list")} aria-pressed={layout === "list"} className={`h-6 px-2 text-[9px] ${layout === "list" ? "bg-[#25282b] text-white" : "text-muted-foreground"}`}><List data-icon="inline-start"/>List</Button><Button type="button" variant="ghost" size="xs" onClick={() => setLayout("grid")} aria-pressed={layout === "grid"} className={`h-6 px-2 text-[9px] ${layout === "grid" ? "bg-[#25282b] text-white" : "text-muted-foreground"}`}><Grid2X2 data-icon="inline-start"/>Grid</Button></div>
        </div>
      </div>
      <div className={`history-scroll min-h-0 flex-1 overflow-y-auto px-0.5 pb-2 pt-2 ${layout === "grid" ? "grid content-start gap-3 sm:grid-cols-2" : "flex flex-col gap-3"}`}>
        <article className={`grid gap-2.5 ${layout === "list" ? "grid-cols-[minmax(0,1fr)_104px]" : "grid-cols-1"}`}>
          <GenerationPreview/>
          <div className="flex min-h-full flex-col justify-between py-1"><div><p className="flex items-center gap-1 text-[9px] font-medium text-primary"><span className="size-1.5 rounded-full bg-primary"/>In progress</p><h3 className="mt-1 text-[10px] font-semibold">Aurora 2.0</h3><div className="mt-2 flex flex-wrap gap-1"><ParameterPill>1080p</ParameterPill><ParameterPill>8.0s</ParameterPill><ParameterPill>16:9</ParameterPill></div></div><p className="text-[8px] text-muted-foreground">Just now</p></div>
        </article>
        <article className={`grid gap-2.5 ${layout === "list" ? "grid-cols-[minmax(0,1fr)_104px]" : "grid-cols-1"}`}>
          <div className="relative aspect-video overflow-hidden rounded-[11px] border border-white/[0.07] bg-[#151719]">
            <button type="button" onClick={() => setIsVideoOpen(true)} aria-label="Open Drift 1.5 video details" className="group absolute inset-0 grid place-items-center outline-none focus-visible:ring-2 focus-visible:ring-primary">
              <Art variant="sunset" className="absolute inset-0" />
              <span className="relative grid size-9 place-items-center rounded-full bg-black/55 text-white transition-transform group-hover:scale-110"><Play className="ml-0.5 size-3.5 fill-white"/></span>
            </button>
            <div className="pointer-events-none absolute right-2 top-2 flex gap-1"><Button type="button" variant="secondary" size="icon-xs" className="pointer-events-auto bg-black/45 text-white hover:bg-black/60" aria-label="Save video"><Heart/></Button><Button type="button" variant="secondary" size="icon-xs" className="pointer-events-auto bg-black/45 text-white hover:bg-black/60" aria-label="Download video"><ArrowDownToLine/></Button></div>
          </div>
          <div className="flex min-h-full flex-col justify-between py-1"><div><p className="text-[8px] text-muted-foreground">Completed</p><h3 className="mt-1 text-[10px] font-semibold">Drift 1.5</h3><div className="mt-2 flex flex-wrap gap-1"><ParameterPill>720p</ParameterPill><ParameterPill>7.0s</ParameterPill><ParameterPill>16:9</ParameterPill></div><p className="mt-2 text-[8px] text-muted-foreground">Nov 26, 2026</p></div></div>
        </article>
      </div>
      <VideoDetailsDialog open={isVideoOpen} onOpenChange={setIsVideoOpen} />
    </section>
  );
}

export function VideoStudio({ initialWorkspace = "guide", initialPreset = "General" }: { initialWorkspace?: Workspace; initialPreset?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const workspace: Workspace = pathname === "/video/history"
    ? "history"
    : pathname === "/video/presets"
      ? "presets"
      : initialWorkspace;
  const [mode, setMode] = useState<StudioMode>("create");
  const [selectedPreset, setSelectedPreset] = useState(initialPreset);

  function navigateWorkspace(nextWorkspace: Workspace) {
    const presetQuery = `?preset=${encodeURIComponent(selectedPreset)}`;
    if (nextWorkspace === "guide") router.push(`/video${presetQuery}`);
    if (nextWorkspace === "presets") router.push(`/video/presets${presetQuery}`);
    if (nextWorkspace === "history") router.push(`/video/history${presetQuery}`);
  }

  return (
    <AppShell active="Video">
      <main className="flex h-[calc(100dvh-62px)] min-h-[530px] w-full gap-2 overflow-hidden px-2.5 pb-2.5 pt-0 max-md:h-auto max-md:min-h-[calc(100dvh-62px)] max-md:flex-col max-md:overflow-visible">
        <VideoPromptPanel activeMode={mode} onModeChange={setMode} selectedPreset={selectedPreset} onChangePreset={() => navigateWorkspace("presets")} />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 max-md:min-h-[550px]">
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 px-1 pt-1"><WorkspaceTabs workspace={workspace} selectedPreset={selectedPreset}/>{workspace === "presets" && <span className="text-[10px] text-muted-foreground">Choose a preset for {mode === "create" ? "your new video" : "your edit"}</span>}</div>
          {workspace === "guide" ? <GuideWorkspace/> : workspace === "presets" ? <PresetWorkspace selectedPreset={selectedPreset} onClose={() => navigateWorkspace("guide")} onSelect={(name) => { setSelectedPreset(name); router.push(`/video?preset=${encodeURIComponent(name)}`); }}/> : <HistoryWorkspace/>}
        </div>
      </main>
    </AppShell>
  );
}
