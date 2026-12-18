"use client";

import { useSearchParams } from "next/navigation";
import { VideoStudio } from "@/components/video-studio";

type Workspace = "guide" | "presets" | "history";

export function VideoStudioRoute({ initialWorkspace = "guide" }: { initialWorkspace?: Workspace }) {
  const searchParams = useSearchParams();
  const initialPreset = searchParams.get("preset") || "General";

  return <VideoStudio initialWorkspace={initialWorkspace} initialPreset={initialPreset} />;
}
