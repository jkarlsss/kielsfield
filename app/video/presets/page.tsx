import { Suspense } from "react";
import { VideoStudio } from "@/components/video-studio";
import { VideoStudioRoute } from "@/components/video-studio-route";

export default function PresetsPage() {
  return (
    <Suspense fallback={<VideoStudio initialWorkspace="presets" />}>
      <VideoStudioRoute initialWorkspace="presets" />
    </Suspense>
  );
}
