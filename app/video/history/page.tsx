import { Suspense } from "react";
import { VideoStudio } from "@/components/video-studio";
import { VideoStudioRoute } from "@/components/video-studio-route";

export default function VideoHistoryPage() {
  return (
    <Suspense fallback={<VideoStudio initialWorkspace="history" />}>
      <VideoStudioRoute initialWorkspace="history" />
    </Suspense>
  );
}
