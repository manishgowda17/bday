# A Little World Made For You ♡

An interactive, Pinterest-inspired romantic birthday scrapbook built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion for **January 5, 2027** (`Asia/Kolkata`).

## 1. Central Personalisation File

All personal details live in one single file:

- [`src/data/birthdayConfig.ts`](src/data/birthdayConfig.ts)

Inside this file you can customise:
- `recipientName`, `recipientNickname`, and `senderName`
- `birthdayDateISO` (defaults to `2027-01-05T00:00:00+05:30` in `Asia/Kolkata`)
- `secretEntrance` — opening envelope greeting & button text
- `hero` — landing page title, subtitle, and birthday-day celebration message
- `memories` — Polaroid gallery photos, captions, and hidden notes (`mem-1.jpg`–`mem-8.jpg`)
- `happyJar` — "Our Little Jar of Happy Notes" paper stars & love vouchers
- `openWhen` — 5 "Open When..." envelope letters
- `voiceMessage` — cassette player voice recording path & label
- `bucketList` — future bucket-list categories & items (progress saves in `localStorage`)
- `visionBoard2027` — 2027 vision board mantra & starter moodboard cards (she can also pin/claim dreams in `localStorage`)
- `secretRoom` — configurable diary passcode (`passcode`), hint, secret message, photo, and final surprise
- `birthdayLetter` — handwritten stationery birthday letter & closing signature
- `grandFinale` — cake, candle wish button, and closing birthday message
- `music` & `virtualHug` — background music track and virtual hug messages

## 2. Replacing Photographs & Audio

### Photographs
1. Add your images to `public/assets/photos/` (for example, `public/assets/photos/mem-1.jpg`).
2. Update the matching `image` field in `src/data/birthdayConfig.ts`:
   ```ts
   image: '/assets/photos/mem-1.jpg'
   ```
   *(Leave `image: ''` to display the illustrated scrapbook placeholder card.)*

### Voice Message, Birthday Song & Background Music
1. Add your recordings to `public/assets/audio/`:
   - `public/assets/audio/voice-message.mp3` (for Voice Message cassette player)
   - `public/assets/audio/happy-birthday.mp3` (your 15s voiced Happy Birthday song played after all candles are blown out)
   - `public/assets/audio/background-music.mp3` (for optional floating background music)
2. Update `voiceMessage.audioSrc`, `grandFinale.songAudioSrc`, or `music.audioSrc` in `src/data/birthdayConfig.ts` if you use different filenames.
   - Tracks never autoplay without user interaction.

## 3. Running Locally

```bash
npm install
npm run dev
```

*(On Windows PowerShell if `npm.ps1` is blocked by execution policy, use `npm.cmd install` and `npm.cmd run dev`.)*

To create a production build:

```bash
npm run build
```
# bday
