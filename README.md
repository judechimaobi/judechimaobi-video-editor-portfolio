# Jude Chimaobi — Video Editor Portfolio

Professional video editor portfolio built with Next.js 14, Tailwind CSS, and Framer Motion.

## Features
- 🎬 Hero section with particle canvas animation
- 🎥 Horizontal-scroll video carousel with YouTube player modal
- ✨ Glassmorphism / glossy design throughout
- 📱 Fully responsive
- ⚡ Framer Motion animations with scroll-triggered reveals
- 📞 Floating CTA with Email / WhatsApp / Phone
- 🔵 Deep blue + electric blue color palette

## Deploy to Vercel (Fastest Way)

### Option A — Vercel CLI
```bash
npm i -g vercel
cd jude-video-portfolio
npm install
vercel
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo — Vercel auto-detects Next.js
4. Click **Deploy**

## Local Development
```bash
npm install
npm run dev
# Open http://localhost:3000
```

## Customizing Your Videos

Open `components/Work.tsx` and replace the `videos` array with your real YouTube video IDs:

```ts
const videos = [
  {
    id: "YOUR_YOUTUBE_VIDEO_ID",   // <-- replace this
    title: "Your Video Title",
    category: "Commercial",
    client: "Your Client",
    desc: "Description of this project.",
    tags: ["Premiere Pro", "Color Grade"],
  },
  // ... more videos
];
```

Get the video ID from any YouTube URL:
`https://www.youtube.com/watch?v=**dQw4w9WgXcQ**` → ID is `dQw4w9WgXcQ`

## Contact Info

Update your contact details in:
- `components/Navbar.tsx` — Hire Me button href
- `components/Hero.tsx` — WhatsApp link
- `components/About.tsx` — email/WhatsApp links
- `components/Services.tsx` — CTA links
- `components/Process.tsx` — CTA link
- `components/Contact.tsx` — all three contacts
- `components/FloatingCTA.tsx` — all three contacts
- `components/Footer.tsx` — links
- `app/layout.tsx` — metadata/SEO

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Google Fonts (Bebas Neue, DM Sans, Space Mono)
