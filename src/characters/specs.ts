import type { CharId } from "../types";

export type HairStyle = "short" | "crop" | "bald" | "topi" | "comb" | "slick" | "saree" | "braid" | "side";
export interface Spec {
  skin: [string, string, string];
  age: "child" | "adult" | "old";
  sex: "m" | "f";
  hair: string; hairStyle: HairStyle;
  beard?: "white" | "mustache" | "thin" | "stubble" | "grayMust";
  beardColor?: string; glasses?: string; wrinkles: number; mark?: "scar" | "mole";
  kind: "shirt" | "panjabi" | "saree" | "suit" | "tee" | "frock";
  top: string; topShade: string; bottom: string;
  bottomKind: "trouser" | "lungi" | "saree" | "none";
  tie?: string; shoes: "shoe" | "sandal" | "bare"; shoeColor: string;
  sleeve: "long" | "short";
  sw: number; belly: number; scale: number; headScale: number; stoop: number;
}

const SK_M: Spec["skin"] = ["#b57c56", "#8b5a3c", "#d4a07a"];
const SK_F: Spec["skin"] = ["#bf8761", "#946445", "#dba983"];
const SK_C: Spec["skin"] = ["#b9805a", "#8f5d40", "#d8a47e"];
const SK_O: Spec["skin"] = ["#a87250", "#7c4f35", "#c8946e"];

const base: Spec = {
  skin: SK_M, age: "adult", sex: "m", hair: "#14100e", hairStyle: "short", wrinkles: 0,
  kind: "shirt", top: "#5d7fa6", topShade: "#3f5878", bottom: "#2a2d38", bottomKind: "trouser",
  shoes: "shoe", shoeColor: "#1b1b1f", sleeve: "long", sw: 62, belly: 0, scale: 1, headScale: 1, stoop: 0,
};

const SPECS: Record<string, Partial<Spec>> = {
  "shawal:work": { mark: "mole", top: "#8a9aa8", topShade: "#5f6e7c", bottom: "#33343c", sleeve: "short", shoes: "sandal", shoeColor: "#4a3a2a" },
  "shawal:interview": { mark: "mole", top: "#e8e2d4", topShade: "#b9b3a4", bottom: "#23252e", sleeve: "long" },
  "shawal:manager": { mark: "mole", kind: "suit", top: "#2c3550", topShade: "#1c2338", bottom: "#1d2030", tie: "#b7352f", wrinkles: 0.1 },
  "chacha:default": { age: "old", skin: SK_O, hair: "#e9e6df", hairStyle: "topi", beard: "white", beardColor: "#ecebe6", wrinkles: 0.9, kind: "panjabi", top: "#e9e4d3", topShade: "#b8b19b", bottom: "#3b5a8f", bottomKind: "lungi", shoes: "sandal", shoeColor: "#5a4630", sw: 58, belly: 10, stoop: 4 },
  "boy:child": { age: "child", skin: SK_C, hair: "#17110d", hairStyle: "crop", mark: "scar", kind: "tee", top: "#c9733a", topShade: "#8f4a22", bottom: "#4b4a52", shoes: "bare", shoeColor: "#000000", sleeve: "short", sw: 56, scale: 0.62, headScale: 1.3 },
  "boy:grown": { age: "adult", skin: SK_M, hair: "#17110d", hairStyle: "side", mark: "scar", top: "#f1efe8", topShade: "#c0bdb2", bottom: "#202330", tie: "#2f6b57", shoes: "shoe", sw: 58, scale: 0.97 },
  "ma:default": { sex: "f", skin: SK_F, hair: "#1a1210", hairStyle: "saree", kind: "saree", top: "#b53d5a", topShade: "#7f2438", bottom: "#b53d5a", bottomKind: "saree", shoes: "sandal", shoeColor: "#6a4a30", wrinkles: 0.25, sw: 50, belly: -4, scale: 0.94 },
  "boss:default": { skin: SK_M, hair: "#4a4640", hairStyle: "bald", beard: "mustache", beardColor: "#2a2420", wrinkles: 0.4, kind: "shirt", top: "#c8c0a8", topShade: "#8f8870", bottom: "#4d3d5e", bottomKind: "lungi", shoes: "sandal", shoeColor: "#3a2b1f", sw: 66, belly: 22 },
  "boss2:plain": { age: "old", skin: SK_O, hair: "#bdbdbd", hairStyle: "comb", beard: "grayMust", beardColor: "#a9a9a9", glasses: "#2a2a2a", wrinkles: 0.8, top: "#d8cdb0", topShade: "#a39878", bottom: "#4a4d52", stoop: 6, sw: 56 },
  "boss2:suit": { age: "old", skin: SK_O, hair: "#cfcfcf", hairStyle: "comb", beard: "grayMust", beardColor: "#bdbdbd", glasses: "#b89a3a", wrinkles: 0.7, kind: "suit", top: "#26272d", topShade: "#16171b", bottom: "#1a1b20", tie: "#7b2d3a", sw: 64 },
  "buyer:default": { skin: SK_M, hair: "#0f0d0c", hairStyle: "slick", beard: "thin", beardColor: "#1a1512", glasses: "#c9a24a", wrinkles: 0.2, kind: "panjabi", top: "#2e6a5a", topShade: "#1e4a3e", bottom: "#d9d2c0", bottomKind: "trouser", shoes: "shoe", shoeColor: "#3a2a1a", belly: 8 },
  "baba:default": { age: "adult", skin: SK_O, hair: "#2b2623", hairStyle: "short", beard: "mustache", beardColor: "#26201c", wrinkles: 0.5, mark: "mole", top: "#8a8f98", topShade: "#5d626b", bottom: "#4b6a4a", bottomKind: "lungi", shoes: "sandal", shoeColor: "#4a3a2a", sleeve: "short" },
  "girl:default": { age: "child", sex: "f", skin: SK_C, hair: "#17110d", hairStyle: "braid", kind: "frock", top: "#c85a8a", topShade: "#8c335c", bottom: "#c85a8a", bottomKind: "none", shoes: "bare", shoeColor: "#000", sleeve: "short", sw: 52, scale: 0.6, headScale: 1.3 },
};

export function getSpec(id: CharId, variant?: string): Spec {
  const defaults: Record<CharId, string> = { shawal: "manager", chacha: "default", boy: "child", ma: "default", boss: "default", boss2: "plain", buyer: "default", baba: "default", girl: "default" };
  const key = `${id}:${variant ?? defaults[id]}`;
  return { ...base, ...(SPECS[key] ?? {}) } as Spec;
}