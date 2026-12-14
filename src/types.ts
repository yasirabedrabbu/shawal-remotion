export type CharId = "shawal" | "chacha" | "boy" | "ma" | "boss" | "boss2" | "buyer" | "baba" | "girl";
export type Emotion =
  | "neutral" | "happy" | "sad" | "angry" | "shock" | "worry" | "smirk"
  | "proud" | "cry" | "laugh" | "tired" | "kind";
export type Gesture =
  | "idle" | "talk" | "point" | "up" | "clasp" | "crossed" | "hips" | "shrug"
  | "freak" | "head" | "give" | "tremble" | "hold" | "belly" | "wave" | "plead";
export type Prop = "note" | "phone" | "biscuit" | "ticket" | "tool" | "none";
export type HeadFx = "anger" | "sweat" | "stars" | "sparkle" | "question" | "exclaim" | "heart" | "none";
export type Look = "cam" | "down" | "up" | "left" | "right" | CharId;
export type BgId = "office" | "shop" | "street" | "footpath" | "rain" | "bus" | "motijheel" | "mess" | "ghat";

export interface TLine { idx: number; section: number; speaker: string; text: string; start: number; end: number }
export interface TCue { start: number; end: number; text: string }
export interface Timeline {
  duration: number;
  sections: { id: number; title: string; start: number; end: number }[];
  lines: TLine[];
  cues: TCue[];
}

export interface ActorDef {
  id: CharId;
  variant?: string;
  x: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  emo?: Emotion;
  gesture?: Gesture;
  hold?: Prop;
  look?: Look;
  /** appear / disappear (line index start) */
  fromLine?: number;
  toLine?: number;
  /** position keyframes by line start */
  path?: { line: number; off?: number; x: number; y?: number; dur?: number }[];
  sit?: boolean;
  tint?: string;
}
export interface Beat {
  line: number; off?: number; who: CharId;
  emo?: Emotion; gesture?: Gesture; hold?: Prop; look?: Look; fx?: HeadFx;
  comic?: "jump" | "shake" | "squash" | "none";
}
export interface CamKey { line: number; off?: number; z: number; x?: number; y?: number; linear?: boolean }
export interface SfxDef {
  file: string; line?: number; off?: number; vol?: number;
  loop?: boolean; /** loop for whole scene */ ambient?: boolean; dur?: number;
}
export interface PopText { line: number; off?: number; text: string; x: number; y: number; color?: string; rot?: number; dur?: number; size?: number }
export type TransitionKind = "fade" | "whip" | "iris" | "wash" | "flash" | "none";
export interface SceneDef {
  id: string;
  title?: string;
  fromLine: number; toLine: number;
  bg: BgId; bgVariant?: string;
  actors: ActorDef[];
  beats: Beat[];
  camera: CamKey[];
  sfx: SfxDef[];
  pops?: PopText[];
  rain?: number; lightning?: number[]; /** line indexes where lightning strikes */
  sepia?: { line: number; off?: number; v: number }[];
  grade?: { color: string; alpha: number };
  transition: TransitionKind;
  overlay?: "noteCloseup" | "tips" | "endcard" | "none";
}