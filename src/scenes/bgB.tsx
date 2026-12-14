import React from "react";
import { BgLayers, BgProps, Lamp, Layer } from "./Layer";
import { FONT_DISPLAY } from "../lib/fonts";
import { hash } from "../lib/ease";

const Skyline = ({ base, c1, c2, seed = 0 }: { base: number; c1: string; c2: string; seed?: number }) => (
  <g>
    {Array.from({ length: 10 }).map((_, i) => {
      const h = 260 + hash(i + seed) * 420;
      return (
        <g key={i}>
          <rect x={-80 + i * 140} y={base - h} width={128} height={h} fill={i % 2 ? c1 : c2} />
          {Array.from({ length: Math.floor(h / 56) }).map((_, j) => <rect key={j} x={-66 + i * 140 + (j % 3) * 36} y={base - h + 18 + j * 52} width={22} height={28} fill="#fff" opacity={0.18} />)}
          {i % 3 === 0 && <rect x={-70 + i * 140} y={base - h + 120} width={110} height={40} fill="#c43b3b" opacity={0.85} />}
        </g>
      );
    })}
  </g>
);

/* ============================ FOOTPATH + BISCUIT STALL (day) ============================ */
export const Footpath = ({ t }: BgProps): BgLayers => ({
  far: (
    <Layer>
      <defs><linearGradient id="fp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9c9a8" /><stop offset="1" stopColor="#efe3c8" /></linearGradient></defs>
      <rect x={-120} y={-120} width={1320} height={1700} fill="url(#fp-sky)" />
      <Skyline base={1000} c1="#b9a98c" c2="#a89a80" seed={4} />
      <rect x={-120} y={900} width={1320} height={140} fill="#fff" opacity={0.18} />
    </Layer>
  ),
  mid: (
    <Layer>
      <rect x={-60} y={980} width={1200} height={520} fill="#7a6a58" />
      {/* biscuit stall */}
      <g transform="translate(560 760)">
        <path d="M -40 -20 L 480 -20 L 520 90 L -80 90 Z" fill="#3b7a58" />
        <path d="M -80 90 h 600 v 20 h -600z" fill="#2a5a40" />
        <rect x={-20} y={110} width={30} height={500} fill="#5a3f2a" /><rect x={460} y={110} width={30} height={500} fill="#5a3f2a" />
        <rect x={-20} y={380} width={510} height={230} fill="#8a5f3a" stroke="#5a3a20" strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x={10 + i * 120} y={250} width={90} height={130} rx={10} fill="#e8f0f4" opacity={0.75} stroke="#a8c0cc" strokeWidth={3} /><ellipse cx={55 + i * 120} cy={340} rx={34} ry={22} fill={["#d9a24a", "#c47a3a", "#e8c070", "#b8672a"][i]} /><rect x={20 + i * 120} y={248} width={70} height={14} rx={4} fill="#c8402a" /></g>)}
        {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={0 + i * 55} y={150 + (i % 2) * 24} width={44} height={60} rx={4} fill={["#e84a3a", "#f2b02a", "#2a8ac8", "#3aa860"][i % 4]} />)}
        <rect x={110} y={-130} width={290} height={90} rx={10} fill="#f6e9b8" stroke="#8a5f3a" strokeWidth={6} />
        <text x={255} y={-68} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={56} fill="#7a2a1a">বিস্কুট চা</text>
      </g>
      {/* hanging signs on left building */}
      <rect x={20} y={430} width={300} height={90} rx={8} fill="#2a58b8" /><text x={170} y={494} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={48} fill="#fff">ফার্মেসি</text>
      <rect x={40} y={640} width={260} height={80} rx={8} fill="#b3202b" /><text x={170} y={698} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={44} fill="#fff">ঢাকা টেইলার্স</text>
      {/* distant pedestrians */}
      {[0, 1, 2].map((i) => { const x = ((t * (40 + i * 25) + i * 400) % 1500) - 200; return <g key={i} transform={`translate(${x} 1190)`} opacity={0.55}><circle cx={0} cy={0} r={22} fill="#2a2a30" /><rect x={-24} y={20} width={48} height={140} rx={20} fill={["#2a4a6a", "#6a2a3a", "#3a5a3a"][i]} /></g>; })}
    </Layer>
  ),
  floor: (
    <Layer>
      <rect x={-120} y={1330} width={1320} height={80} fill="#9a8a78" />
      <rect x={-120} y={1410} width={1320} height={750} fill="#847564" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${-120 + i * 120} 1410 V 2160`} stroke="#000" strokeOpacity={0.12} strokeWidth={3} />)}
      <path d="M -120 1560 H 1200 M -120 1740 H 1200" stroke="#000" strokeOpacity={0.12} strokeWidth={3} />
    </Layer>
  ),
  fg: (
    <Layer>
      <rect x={950} y={200} width={26} height={1300} fill="#4a4a50" />
      <rect x={880} y={260} width={170} height={80} rx={6} fill="#fff" /><text x={965} y={318} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={44} fill="#c0392b">মিরপুর ১০</text>
    </Layer>
  ),
});

/* ============================ RAINY NIGHT STREET ============================ */
export const RainStreet = ({ t }: BgProps): BgLayers => ({
  far: (
    <Layer>
      <defs><linearGradient id="rn-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05070f" /><stop offset="1" stopColor="#1b2540" /></linearGradient></defs>
      <rect x={-120} y={-120} width={1320} height={1700} fill="url(#rn-sky)" />
      <Skyline base={1020} c1="#121a30" c2="#0e1426" seed={11} />
      <rect x={-120} y={880} width={1320} height={200} fill="#4a6a9a" opacity={0.12} />
    </Layer>
  ),
  mid: (
    <Layer>
      <rect x={-60} y={980} width={1200} height={520} fill="#10162a" />
      {/* bus stop shelter */}
      <g transform="translate(420 760)">
        <rect x={0} y={0} width={560} height={30} rx={8} fill="#2c3a58" />
        <rect x={10} y={30} width={14} height={560} fill="#2c3a58" /><rect x={536} y={30} width={14} height={560} fill="#2c3a58" />
        <rect x={24} y={60} width={512} height={440} fill="#7ab0e0" opacity={0.1} />
        <rect x={60} y={-90} width={440} height={80} rx={8} fill="#0d4a8a" /><text x={280} y={-34} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={48} fill="#fff">বাস স্টপ · মতিঝিল</text>
        <rect x={60} y={400} width={440} height={20} rx={6} fill="#3a4a6a" />
      </g>
      <Lamp id="rn-l2" x={190} y={620} r={420} c="#ffd9a0" o={0.5} />
    </Layer>
  ),
  floor: (
    <Layer>
      <defs><linearGradient id="rn-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2340" /><stop offset="1" stopColor="#0c1124" /></linearGradient></defs>
      <rect x={-120} y={1340} width={1320} height={820} fill="url(#rn-fl)" />
      {/* wet reflections */}
      <ellipse cx={190} cy={1560} rx={160} ry={380} fill="#ffd9a0" opacity={0.1 + Math.sin(t * 3) * 0.01} />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={150 + i * 280} cy={1500 + i * 70} rx={130} ry={16} fill="#8ab4e8" opacity={0.14} />)}
    </Layer>
  ),
  fg: (
    <Layer>
      <rect x={90} y={380} width={22} height={1100} fill="#05070f" />
      <rect x={60} y={360} width={170} height={20} rx={8} fill="#05070f" />
      <ellipse cx={190} cy={386} rx={36} ry={8} fill="#fff4c8" />
    </Layer>
  ),
});

/* ============================ CROWDED DHAKA BUS ============================ */
export const Bus = ({ t }: BgProps): BgLayers => {
  const sc = (t * 120) % 1400;
  return {
    far: (
      <Layer>
        <defs><linearGradient id="bs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6f7f96" /><stop offset="1" stopColor="#b7bfc9" /></linearGradient></defs>
        <rect x={-120} y={-120} width={1320} height={1700} fill="#2a3a30" />
        <rect x={40} y={330} width={1000} height={600} fill="url(#bs-sky)" />
        <svg x={40} y={330} width={1000} height={600} viewBox="0 0 1000 600" overflow="hidden">
          {[0, 1].map((k) => <g key={k} transform={`translate(${-sc + k * 1400} 0)`}><Skyline base={560} c1="#8a96a8" c2="#6f7b8c" seed={k * 5 + 2} /></g>)}
          <rect x={0} y={520} width={1000} height={80} fill="#4a4a50" />
        </svg>
        <path d="M 340 330 V 930 M 700 330 V 930" stroke="#c8d2cc" strokeWidth={22} />
        <rect x={40} y={330} width={1000} height={600} fill="none" stroke="#c8d2cc" strokeWidth={26} rx={20} />
        <rect x={-120} y={940} width={1320} height={620} fill="#c9503a" />
        <rect x={-120} y={90} width={1320} height={230} fill="#e8e1c8" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 270} y={120} width={230} height={60} rx={8} fill={["#f1b02a", "#3aa860", "#e84a3a", "#2a8ac8"][i]} />)}
        <text x={540} y={290} textAnchor="middle" fontFamily={FONT_DISPLAY} fontWeight={800} fontSize={52} fill="#3a2a1a">ঢাকা – মতিঝিল · সবার জন্য ভাড়া ৫ টাকা</text>
      </Layer>
    ),
    mid: (
      <Layer>
        {/* seat rows behind */}
        {[0, 1, 2].map((i) => <g key={i}><rect x={70 + i * 330} y={880} width={250} height={330} rx={30} fill="#2f6a46" stroke="#1d4a30" strokeWidth={4} /><rect x={90 + i * 330} y={900} width={210} height={90} rx={20} fill="#3f8a5c" opacity={0.6} /></g>)}
        {/* crowd silhouettes */}
        {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={0.75}><circle cx={90 + i * 230} cy={870 + (i % 2) * 26} r={36} fill={["#3a2a22", "#2a2a32", "#4a3a2a"][i % 3]} /><rect x={42 + i * 230} y={904 + (i % 2) * 26} width={96} height={300} rx={36} fill={["#5a6a8a", "#8a4a4a", "#4a7a5a", "#7a6a3a"][i % 4]} /></g>)}
        {/* handrail */}
        <rect x={-60} y={500} width={1200} height={14} fill="#c8c8c8" />
      </Layer>
    ),
    floor: (
      <Layer>
        <rect x={-120} y={1360} width={1320} height={800} fill="#3a3a40" />
        <path d="M -120 1440 H 1200 M -120 1560 H 1200 M -120 1700 H 1200 M -120 1860 H 1200" stroke="#000" strokeOpacity={0.3} strokeWidth={5} />
      </Layer>
    ),
    fg: (
      <Layer>
        {/* swinging straps */}
        {[0, 1, 2, 3, 4].map((i) => { const sw = Math.sin(t * 2.2 + i) * 14; return <g key={i} transform={`translate(${130 + i * 210} 514) rotate(${sw} 0 0)`}><path d="M 0 0 V 170" stroke="#d8d8d8" strokeWidth={6} /><circle cx={0} cy={196} r={30} fill="none" stroke="#e8e8e8" strokeWidth={9} /></g>; })}
        {/* seat back foreground */}
        <rect x={-60} y={1380} width={1200} height={50} rx={22} fill="#2f6a46" />
        <rect x={-60} y={1428} width={1200} height={400} fill="#215038" />
      </Layer>
    ),
  };
};