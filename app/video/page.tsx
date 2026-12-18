import { Suspense } from "react";
import { VideoStudio } from "@/components/video-studio";
import { VideoStudioRoute } from "@/components/video-studio-route";

export default function VideoPage() {
  return (
    <Suspense fallback={<VideoStudio />}>
      <VideoStudioRoute />
    </Suspense>
  );
}
