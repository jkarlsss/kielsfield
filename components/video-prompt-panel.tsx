"use client";

import { AudioLines, Clock3, ImagePlus, Sparkles } from "lucide-react";
import { Art, ModelSelect, ParameterPill } from "@/components/openstudio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function VideoPromptPanel({ activeMode = "create", onModeChange, selectedPreset = "General", onChangePreset, promptText }: { activeMode?: "create" | "edit"; onModeChange?: (mode: "create" | "edit") => void; selectedPreset?: string; onChangePreset?: () => void; promptText?: string }) {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-2.5 overflow-y-auto border-r border-white/[0.05] bg-[#0c0d0e] px-4 pb-4 pt-3 md:w-[320px] xl:w-[380px] 2xl:w-[440px]">
      <div className="flex items-center gap-5 border-b border-white/[0.07] pb-2 text-sm">
        <button type="button" aria-pressed={activeMode === "create"} onClick={() => onModeChange?.("create")} className={`pb-1.5 ${activeMode === "create" ? "border-b-2 border-primary font-semibold text-white" : "text-muted-foreground hover:text-white"}`}>Create Video</button>
        <button type="button" aria-pressed={activeMode === "edit"} onClick={() => onModeChange?.("edit")} className={`pb-1.5 ${activeMode === "edit" ? "border-b-2 border-primary font-semibold text-white" : "text-muted-foreground hover:text-white"}`}>Edit Video</button>
      </div>

      <Card className="relative overflow-hidden rounded-xl border-white/[0.08] bg-[#17191c] p-2.5">
        <Art variant="aurora" className="absolute inset-0 opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131518] via-[#131518]/75 to-transparent" />
        <div className="relative flex h-[68px] flex-col justify-end">
          <Button type="button" variant="secondary" size="xs" onClick={onChangePreset} className="absolute right-0 top-0 h-7 gap-1 rounded-md border border-white/10 bg-black/25 px-3 text-xs text-white/80 hover:bg-black/40"><Sparkles data-icon="inline-start" />Change</Button>
          <p className="text-sm font-semibold uppercase text-primary">{selectedPreset}</p>
          <p className="text-xs text-[#c0c5cc]">Aurora 2.0</p>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/[0.08] bg-[#151719] p-2.5">
        {["Start frame", "End frame"].map((label) => <div key={label} className="flex h-[88px] flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-white/[0.09] bg-[#1b1d20] text-center">
          <span className="self-end pr-2 text-xs text-[#777d86]">Optional</span><ImagePlus className="size-5 text-[#9ca2aa]" /><span className="text-[13px] text-[#9da3ac]">{label}</span>
        </div>)}
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#151719] p-3">
        <FieldGroup className="gap-1">
          <Field className="gap-1">
            <FieldLabel htmlFor="video-prompt" className="text-xs text-[#858b93]">Prompt</FieldLabel>
            <Textarea id="video-prompt" defaultValue={promptText} placeholder={'Describe your video, like “A woman walking through a neon-lit city.” Add elements using @'} className="min-h-[80px] resize-none border-0 bg-transparent p-0 text-[13px] leading-[1.5] text-white placeholder:text-[#737a83] focus-visible:ring-0 md:text-[13px]" />
          </Field>
        </FieldGroup>
        <div className="mt-2 flex flex-wrap gap-1">
          <Badge variant="secondary" className="h-6 bg-[#24272a] px-2.5 text-[11px] text-[#d5d9df]"><Sparkles data-icon="inline-start" />Enhance on</Badge>
          <Badge variant="secondary" className="h-6 bg-[#24272a] px-2.5 text-[11px] text-[#d5d9df]"><AudioLines data-icon="inline-start" />On</Badge>
          <Badge variant="secondary" className="h-6 bg-[#24272a] px-2.5 text-[11px] text-[#d5d9df]">@ Elements</Badge>
        </div>
      </div>

      <ModelSelect />
      <div className="grid grid-cols-3 gap-1.5">
        <ParameterPill className="text-xs"><Clock3 className="mr-1 inline size-4" />8s</ParameterPill>
        <ParameterPill className="text-xs"><span className="mr-1">▭</span>16:9</ParameterPill>
        <ParameterPill className="text-xs"><span className="mr-1">◇</span>1080p</ParameterPill>
      </div>
      <Button className="h-12 rounded-lg bg-[#caff10] text-sm font-semibold text-[#171a0e] hover:bg-[#dcff5c]">Generate <span>＋</span> 30</Button>
    </aside>
  );
}
