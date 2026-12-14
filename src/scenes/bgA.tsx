import React from "react";
import { BgLayers, BgProps, Lamp } from "./Layer";
import { Layer } from "./Layer";
import { FONT_BN, FONT_DISPLAY } from "../lib/fonts";
import { hash } from "../lib/ease";

/* ============================ OFFICE (manager's office / hook) ============================ */
export const Office = ({ t, v }: BgProps): BgLayers => {
  const dusk = v === "dusk";
  const sky = dusk ? ["#ff9a5a", "#c9566a", "#3b2a58"] : ["#9fd3ff", "#cfe9ff", "#f4f9ff"];
  return {
    far: (
      <Layer>
        <defs>
          <linearGradient id="of-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? "#5b4a5e" : "#e8dcc6"} /><stop offset="1" stopColor={dusk ? "#3a3045" : "#cdbf9f"} /></linearGradient>
          <linearGradient id="of-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="0.6" stopColor={sky[1]} /><stop offset="1" stopColor={sky[2]} /></linearGradient>
        </defs>
        <rect x={-120} y={-120} width={1320} height={1700} fill="url(#of-wall)" />
        {/* big window */}
        <rect x={110} y={250} width={860} height={760} rx={10} fill="url(#of-sky)" stroke="#3a3238" strokeWidth={14} />
        {Array.from({ length: 11 }).map((_, i) => { const h = 160 + hash(i) * 330; const x = 120 + i * 78; return <g key={i}><rect x={x} y={1000 - h} width={66} height={h} fill={dusk ? "#2b2140" : "#7d92b3"} opacity={0.9} />{Array.from({ length: Math.floor(h / 48) }).map((_, j) => <rect key={j} x={x + 10 + (j % 2) * 26} y={1000 - h + 14 + j * 44} width={16} height={20} fill={dusk ? "#ffd27a" : "#cfe3ff"} opacity={dusk ? 0.8 : 0.6} />)}</g>; })}
        <path d="M 540 250 V 1010 M 110 630 H 970" stroke="#3a3238" strokeWidth={10} />
        <path d="M 130 270 L 330 270 L 130 700 Z" fill="#fff" opacity={0.12} />
      </Layer>
    ),
    mid: (
      <Layer>
        {/* bookshelf */}
        <rect x={-60} y={560} width={150} height={760} fill="#4a3426" />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-50} y={600 + i * 170} width={130} height={8} fill="#2c1e15" />{Array.from({ length: 6 }).map((_, j) => <rect key={j} x={-44 + j * 21} y={540 + i * 170 + 66 - hash(i * 7 + j) * 30} width={16} height={34 + hash(i * 7 + j) * 30} fill={["#b04a3a", "#3a6ea5", "#d9a441", "#4a8a6a", "#7a4a8a"][(i + j) % 5]} />)}</g>)}
        {/* frame + nameplate wall art */}
        <rect x={380} y={90} width={320} height={110} rx={8} fill="#f6efe0" stroke="#6b4a2a" strokeWidth={8} />
        <text x={540} y={160} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={54} fill="#6b4a2a">মানুষ হও</text>
        {/* plant */}
        <g transform="translate(990 1160)"><rect x={-40} y={60} width={80} height={110} rx={10} fill="#8a5a3a" />{[-50, -20, 10, 40].map((a, i) => <path key={i} d={`M 0 60 Q ${a * 2} -40 ${a * 3} ${-110 + i * 10}`} stroke="#2d7a48" strokeWidth={26} strokeLinecap="round" fill="none" />)}</g>
        {/* desk */}
        <rect x={140} y={1220} width={800} height={26} rx={6} fill="#6a4630" />
        <rect x={160} y={1246} width={760} height={260} fill="#573823" />
        <rect x={330} y={1130} width={150} height={92} rx={6} fill="#20242c" /><rect x={338} y={1138} width={134} height={72} fill={dusk ? "#ffd27a" : "#8fd0ff"} opacity={0.75} />
        <rect x={575} y={1175} width={160} height={46} rx={4} fill="#f3efe4" stroke="#b9ae92" /><text x={655} y={1208} textAnchor="middle" fontFamily={FONT_BN} fontWeight={700} fontSize={26} fill="#3a2a1a">ম্যানেজার</text>
      </Layer>
    ),
    floor: (
      <Layer>
        <defs><linearGradient id="of-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dusk ? "#40303a" : "#7e5b44"} /><stop offset="1" stopColor={dusk ? "#231a22" : "#4a3425"} /></linearGradient></defs>
        <rect x={-120} y={1440} width={1320} height={720} fill="url(#of-fl)" />
        <path d="M -120 1560 H 1200 M -120 1720 H 1200 M -120 1900 H 1200" stroke="#000" strokeOpacity={0.18} strokeWidth={3} />
        <rect x={150} y={1450} width={780} height={60} fill="#fff" opacity={0.05} />
      </Layer>
    ),
    fg: dusk ? <Layer><Lamp id="of-sun" x={200} y={500} r={700} c="#ffb86b" o={0.25} /></Layer> : undefined,
  };
};

/* ============================ MOBILE REPAIR SHOP ============================ */
export const Shop = ({ t }: BgProps): BgLayers => ({
  far: (
    <Layer>
      <rect x={-120} y={-120} width={1320} height={1700} fill="#6a7a74" />
      {Array.from({ length: 5 }).map((_, r) => <g key={r}><rect x={-60} y={330 + r * 190} width={1200} height={10} fill="#3a3f3c" />{Array.from({ length: 12 }).map((_, c) => <rect key={c} x={-40 + c * 98} y={250 + r * 190 + hash(r * 13 + c) * 14} width={74} height={80 - hash(r * 13 + c) * 14} rx={4} fill={["#d9d4c4", "#4a6a8a", "#c47a3a", "#2e2f34"][(r + c) % 4]} />)}</g>)}
      <rect x={90} y={60} width={900} height={150} rx={14} fill="#1b5e3a" stroke="#f1e7b0" strokeWidth={8} />
      <text x={540} y={160} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={72} fill="#fff4c2">আল-আমিন মোবাইল সার্ভিসিং</text>
    </Layer>
  ),
  mid: (
    <Layer>
      <rect x={-60} y={940} width={1200} height={560} fill="#4b3a2c" />
      <rect x={-60} y={930} width={1200} height={22} fill="#8a6a48" />
      {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={40 + i * 170} y={990} width={110} height={190} rx={10} fill="#1d2230" stroke="#8a8f99" strokeWidth={3} /><rect x={50 + i * 170} y={1004} width={90} height={150} rx={4} fill={["#3a7ac8", "#2fa86a", "#c8503a", "#c89a3a"][i % 4]} opacity={0.8} /></g>)}
      <Lamp id="sh-tube" x={540} y={260} r={560} c="#e8ffe0" o={0.28} />
      <rect x={300} y={270} width={480} height={16} rx={8} fill="#f5fff0" opacity={0.95 - (Math.sin(t * 30) > 0.97 ? 0.5 : 0)} />
    </Layer>
  ),
  floor: (
    <Layer>
      <rect x={-120} y={1450} width={1320} height={720} fill="#6d675c" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-120 + i * 180} 1450 L ${-320 + i * 260} 2100`} stroke="#000" strokeOpacity={0.15} strokeWidth={3} />)}
    </Layer>
  ),
  fg: (
    <Layer>
      <rect x={-60} y={1330} width={1200} height={44} fill="#8a6a48" />
      <rect x={-60} y={1374} width={1200} height={420} fill="#3e2f23" />
      {[0, 1, 2].map((i) => <g key={i}><rect x={80 + i * 330} y={1296} width={180} height={34} rx={5} fill="#2b2e36" /><circle cx={110 + i * 330} cy={1290} r={10} fill="#c8c8c8" /></g>)}
      <rect x={760} y={1250} width={110} height={80} rx={6} fill="#1e2128" stroke="#999" /><rect x={770} y={1258} width={90} height={56} fill="#3a7ac8" />
    </Layer>
  ),
});

/* ============================ MIRPUR 10 STREET (night) ============================ */
export const Street = ({ t }: BgProps): BgLayers => {
  const rick = ((t * 150) % 1900) - 400;
  return {
    far: (
      <Layer>
        <defs><linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070b1c" /><stop offset="1" stopColor="#2a2650" /></linearGradient></defs>
        <rect x={-120} y={-120} width={1320} height={1700} fill="url(#st-sky)" />
        {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={hash(i) * 1200 - 60} cy={hash(i + 40) * 500} r={1.6} fill="#fff" opacity={0.6} />)}
        <path d="M -120 760 H 1200 V 830 H -120 Z" fill="#14172b" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-100 + i * 190} y={760} width={30} height={160} fill="#14172b" />)}
        {Array.from({ length: 9 }).map((_, i) => { const h = 300 + hash(i + 3) * 380; return <g key={i}><rect x={-80 + i * 150} y={1000 - h} width={136} height={h} fill="#1b1f3a" />{Array.from({ length: Math.floor(h / 50) }).map((_, j) => <rect key={j} x={-66 + i * 150 + (j % 3) * 40} y={1000 - h + 20 + j * 46} width={22} height={22} fill="#ffd27a" opacity={hash(i * 9 + j) > 0.4 ? 0.8 : 0.1} />)}</g>; })}
      </Layer>
    ),
    mid: (
      <Layer>
        <rect x={-60} y={900} width={1200} height={600} fill="#1e2036" />
        {[0, 1, 2].map((i) => <g key={i}><rect x={20 + i * 360} y={960} width={330} height={330} fill={["#2a2d4a", "#33283f", "#243344"][i]} /><rect x={40 + i * 360} y={1010} width={290} height={200} fill="#ffd9a0" opacity={0.18} /><rect x={30 + i * 360} y={930} width={310} height={64} rx={8} fill={["#b3202b", "#1b7a4e", "#2a58b8"][i]} /></g>)}
        <text x={185} y={975} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={40} fill="#fff">মিরপুর ১০</text>
        <text x={545} y={975} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={36} fill="#fff">মোবাইল বাজার</text>
        <text x={905} y={975} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={36} fill="#fff">হোটেল ঢাকা</text>
        {/* rickshaw */}
        <g transform={`translate(${rick} 1230)`}><circle cx={0} cy={60} r={44} fill="none" stroke="#c8c8d0" strokeWidth={5} /><circle cx={190} cy={60} r={44} fill="none" stroke="#c8c8d0" strokeWidth={5} /><path d="M 0 60 L 60 -20 H 160 L 190 60" stroke="#e0c04a" strokeWidth={7} fill="none" /><path d="M 70 -20 Q 130 -150 220 -90 L 200 -20 Z" fill="#d6483a" /><rect x={62} y={-20} width={100} height={30} fill="#e8a43a" /></g>
      </Layer>
    ),
    floor: (
      <Layer>
        <rect x={-120} y={1320} width={1320} height={80} fill="#2c2f4a" />
        <rect x={-120} y={1400} width={1320} height={760} fill="#262839" />
        <path d="M -120 1700 H 1200" stroke="#f2e6a0" strokeWidth={10} strokeDasharray="90 70" opacity={0.5} />
      </Layer>
    ),
    fg: (
      <Layer>
        <rect x={60} y={500} width={20} height={900} fill="#0c0e1a" />
        <Lamp id="st-l1" x={70} y={520} r={420} c="#ffd27a" o={0.55} />
        <path d="M -120 560 Q 400 620 1200 540 M -120 600 Q 400 660 1200 580" stroke="#0c0e1a" strokeWidth={5} fill="none" />
      </Layer>
    ),
  };
};