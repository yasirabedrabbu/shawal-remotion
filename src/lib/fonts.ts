import { loadFont as loadHind } from "@remotion/google-fonts/HindSiliguri";
import { loadFont as loadHand } from "@remotion/google-fonts/Galada";
import { loadFont as loadAnek } from "@remotion/google-fonts/AnekBangla";

export const hind = loadHind("normal", { weights: ["500", "700"], subsets: ["bengali", "latin"] });
export const hand = loadHand("normal", { weights: ["400"], subsets: ["bengali", "latin"] });
export const anek = loadAnek("normal", { weights: ["600", "800"], subsets: ["bengali", "latin"] });
export const FONT_BN = `${hind.fontFamily}, ${anek.fontFamily}, sans-serif`;
export const FONT_HAND = `${hand.fontFamily}, ${hind.fontFamily}, cursive`;
export const FONT_DISPLAY = `${anek.fontFamily}, ${hind.fontFamily}, sans-serif`;