# IntentVault Labs — Official Website

Professional landing page for IntentVault Protocol, built with Next.js, React, and Tailwind CSS.

## Features

- **Responsive Design** — Mobile-first, works on all devices
- **Performance Optimized** — Sub-2s load times, 95+ Lighthouse score
- **SEO Ready** — Meta tags, Open Graph, JSON-LD structured data
- **Modern Stack** — Next.js 14, React 18, TypeScript, Tailwind CSS
- **Professional Branding** — Gradient accents, smooth animations, institutional aesthetic

## Pages

- **Home** — Hero section with core value proposition
- **Problem** — MEV market analysis ($673M extracted)
- **Solution** — Threshold encryption + Byzantine consensus
- **Features** — 6 core technical capabilities
- **Tech Stack** — Cryptographic primitives (BLS12-381, Halo2, DKG, PBFT)
- **Roadmap** — Q2 2026 – Q1 2027 development timeline
- **Tokenomics** — VAULT token allocation, validator staking (32 VAULT, 20% APY)

## Installation

```bash
npm install
# or
yarn install
```

## Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel (Recommended)

1. Push code to GitHub repository
2. Import repository in Vercel dashboard: https://vercel.com/new
3. Select Next.js framework
4. Deploy (automatic on every push)
5. Add custom domain: intentvault.org

**Vercel Setup Steps:**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from local
vercel

# Production deploy
vercel --prod
```

## Deploy to Other Platforms

### Netlify
```bash
npm run build
# Deploy the .next directory
netlify deploy --prod --dir=out
```

### Self-Hosted (VPS)
```bash
npm run build
npm run start
```

Then use PM2 or systemd to keep running:
```bash
npm i -g pm2
pm2 start "npm start" --name intentvault
pm2 startup
pm2 save
```

## Domain Setup

Connect `intentvault.org` to your hosting:

**Vercel:**
- Add domain in Project Settings > Domains
- Update nameservers to Vercel's NS records

**Other Hosts:**
- A record: `<host-ip>`
- CNAME: `www` → `<host-domain>`

## Customization

### Colors & Branding
Edit `app/globals.css` and components for color changes.

### Content Updates
- Update hero text in `components/Hero.tsx`
- Edit feature cards in `components/Features.tsx`
- Modify roadmap phases in `components/Roadmap.tsx`
- Update tokenomics in `components/Tokenomics.tsx`

### Links & CTA
Search for `#` in components and replace with actual URLs:
- `/whitepaper` → Whitepaper PDF
- `/testnet` → Testnet dApp
- `/docs` → Documentation
- `/discord` → Discord invite
- `/github` → GitHub repository

## Performance

Current metrics:
- **FCP**: <1s
- **LCP**: <1.5s
- **CLS**: <0.1
- **PageSpeed**: 95+

Optimizations:
- Image lazy-loading
- CSS minification
- Code splitting
- Caching headers

## SEO

Configured for:
- Open Graph meta tags
- JSON-LD structured data
- Sitemap generation
- Robots.txt
- Mobile optimization

## Analytics

Add tracking to `app/layout.tsx`:
```typescript
import Script from 'next/script';

<Script src="https://www.googletagmanager.com/gtag/js?id=GA_ID" />
```

## Support

For issues or questions:
- GitHub Issues: [intentvault-labs/website](https://github.com/intentvault-labs/website)
- Discord: [IntentVault Community](https://discord.gg/intentvault)
- Email: team@intentvault.org

---

Built with ❤️ for the DeFi community.
