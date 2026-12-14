import React from "react";
import { Composition, staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { ShawalVideo } from "./Video";
import { FPS, HEIGHT, WIDTH } from "./config";
import { timeline } from "./lib/timeline";

export const Root: React.FC = () => (
  <Composition
    id="Shawal"
    component={ShawalVideo}
    width={WIDTH}
    height={HEIGHT}
    fps={FPS}
    durationInFrames={Math.ceil(timeline.duration * FPS)}
    calculateMetadata={async () => {
      // Duration comes from the REAL audio file length.
      const sec = await getAudioDurationInSeconds(staticFile("audio/long.wav"));
      return { durationInFrames: Math.ceil(sec * FPS) };
    }}
  />
);