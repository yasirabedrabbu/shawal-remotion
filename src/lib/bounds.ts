import { SCENES } from "../data/direction";
import { timeline } from "./timeline";

/** Scene boundaries = midpoint of the pause between the last line of a scene and the first of the next. */
export const TR = 0.3; // half-width of every transition (seconds)
export const BOUNDS = SCENES.map((s, i) => ({
  start: i === 0 ? 0 : (timeline.lines[SCENES[i - 1].toLine].end + timeline.lines[s.fromLine].start) / 2,
  end: i === SCENES.length - 1 ? timeline.duration + 1 : (timeline.lines[s.toLine].end + timeline.lines[SCENES[i + 1].fromLine].start) / 2,
}));