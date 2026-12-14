# শাওয়াল: Remotion video project

9:16, 60fps Bangla story video। Duration নেয় আসল audio থেকে। Lip sync করে Rhubarb (phonetic mode), শুধু বক্তার মুখ নড়ে।

## Folder structure
```
shawal-remotion/
├─ package.json  tsconfig.json  remotion.config.ts  .gitignore
├─ assets/script.md              ← আপনার voiceover script (@name marker সহ)
├─ public/
│  ├─ audio/long.wav, long.srt   ← আপনার audio + SRT (আপনাকে রাখতে হবে)
│  └─ sfx/*.wav                  ← `npm run sfx` বানায়
├─ scripts/
│  ├─ build-timeline.ts          ← script + SRT মিলিয়ে speaker timeline
│  ├─ lipsync.ts                 ← Rhubarb phonetic mode চালায়
│  ├─ gen-sfx.ts                 ← sound effect বানায়
│  └─ chunks.ts                  ← parallel render এর frame range
├─ .github/workflows/render.yml  ← GitHub Actions render
└─ src/
   ├─ index.ts  Root.tsx  Video.tsx  config.ts  types.ts
   ├─ data/direction.ts          ← প্রতি line এর emotion, gesture, camera, SFX
   ├─ data/generated/            ← timeline.json, lipsync.json (script বানায়)
   ├─ lib/        ease color theme fonts timeline bounds
   ├─ characters/ specs emotions gestures Actor CharacterSVG
   ├─ scenes/     Layer bgA bgB bgC SceneView
   ├─ vfx/        Rain Lightning Overlays PopText
   ├─ ui/         Captions TitleCard NoteCloseup Tips EndCard
   └─ audio/Sfx.tsx
```

## আগে যা লাগবে
- Node 20+ আর ffmpeg
- Rhubarb Lip Sync v1.13.0: https://github.com/DanielSWolf/rhubarb-lip-sync/releases
- আপনার তিন file: `assets/script.md`, `public/audio/long.wav`, `public/audio/long.srt`

## Local এ চালানো
```bash
npm install
npm run sfx                                   # sound effect বানায়
RHUBARB_BIN=/path/to/rhubarb npm run lipsync  # lip sync JSON
npm run timeline                              # speaker timeline JSON
npm run studio                                # preview (render হয় না)
```
`lipsync` আর `timeline` না চালালে `src/data/generated/*.json` থাকবে না, build fail করবে।

## GitHub Actions এ render
1. Repo তে `public/audio/long.wav`, `long.srt` আর `assets/script.md` commit করুন।
2. Actions → **Render video** → Run workflow (chunks সংখ্যা বদলাতে পারেন, default 8)।
3. Jobs: `prepare` (Rhubarb + timeline + frame range) → `render` (parallel, শুধু video) + `audio` (voice আর SFX একবারে) → `join` (ffmpeg concat + mux)।
4. শেষে `shawal-mp4` artifact থেকে MP4 নামান।

Audio আলাদা একবার render হয়, তাই chunk এর সীমায় sync নড়ে না।

## বদলাতে চাইলে
- অভিনয়, camera, SFX, pop text: `src/data/direction.ts` (সব `line` index দিয়ে audio এর সাথে বাঁধা)
- character এর চেহারা, পোশাক: `src/characters/specs.ts`
- background: `src/scenes/bgA.tsx`, `bgB.tsx`, `bgC.tsx`
- audio বদলালে SRT আর script ও বদলান, তারপর `lipsync` আর `timeline` আবার চালান

## Design system
STYLE: realistic-ish 2D vector, warm cinematic | COLORS: amber, night navy, caption yellow `#ffd43b` | TYPOGRAPHY: Hind Siliguri + Anek Bangla, হাতের লেখায় Galada | KEY EFFECTS: parallax camera, rain, lightning, sepia flashback | AVOID: emoji icon, দীর্ঘ static shot

## Character
শাওয়াল, মজিদ চাচা, ক্ষুধার্ত ছেলে (শিশু আর বড় দুই রূপ), তার মা, মহাজন, বড় সাহেব (`boss2`), নোট ক্রেতা। Flashback এর জন্য বাবা আর ছোট মেয়ে যোগ করা হয়েছে (script এ marker নেই)।