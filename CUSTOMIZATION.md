# Website Customization Guide

Quick reference for customizing IntentVault website for your needs.

## Content Updates

### Hero Section (`components/Hero.tsx`)
```typescript
// Change headline
<h1 className="text-5xl md:text-7xl font-bold">
  <span className="gradient-text">Your Headline Here</span>
  <br />
  <span className="text-white">Subheadline</span>
</h1>

// Change stats
<div className="text-3xl font-bold text-blue-400">YOUR_NUMBER</div>
<div className="text-slate-400">Your Label</div>
```

### Problem Section (`components/Problem.tsx`)
```typescript
// Edit problem cards
<h3 className="text-xl font-bold">Your Problem Title</h3>
<p className="text-slate-300">Your problem description</p>
```

### Solution Section (`components/Solution.tsx`)
Replace the 3 solution steps with your own.

### Features Section (`components/Features.tsx`)
```typescript
const features = [
  {
    title: 'Your Feature',
    description: 'Feature description',
    icon: '🎯',  // Any emoji
  },
  // Add more...
];
```

### Roadmap (`components/Roadmap.tsx`)
```typescript
{
  quarter: 'Q2 2026',
  title: 'Phase Title',
  items: [
    'Milestone 1',
    'Milestone 2',
  ],
  status: 'In Progress',  // or 'Planned', 'Future'
}
```

### Tokenomics (`components/Tokenomics.tsx`)
```typescript
const allocation = [
  { 
    label: 'Your Category', 
    percentage: 25,  // Total must = 100
    color: 'from-blue-500 to-blue-600' 
  },
];
```

---

## Colors & Styling

### Global Color Palette (`app/globals.css`)
```css
:root {
  --primary: #60a5fa;      /* Blue-400 */
  --secondary: #a78bfa;    /* Purple-400 */
  --accent: #f43f5e;       /* Rose-500 */
  --background: #0f172a;   /* Slate-950 */
}
```

### Component Gradients
```typescript
// Blue gradient
className="from-blue-500 to-blue-600"

// Purple gradient
className="from-purple-500 to-purple-600"

// Rainbow
className="from-blue-500 via-purple-500 to-pink-500"
```

### Text Colors
```typescript
className="text-blue-400"      // Primary
className="text-slate-300"     // Secondary
className="text-slate-400"     // Muted
className="gradient-text"      // Gradient (custom)
```

---

## Links & Buttons

### Update Button Links (`components/Header.tsx`, etc)
```typescript
<a href="https://your-whitepaper-url.com">
  Download Whitepaper
</a>

<button onClick={() => window.location.href = '/testnet'}>
  View Testnet
</button>
```

### Navigation Links
Edit `<Header />` to add/remove menu items.

### Social Links (`components/Footer.tsx`)
```typescript
<a href="https://twitter.com/intentvault">Twitter</a>
<a href="https://discord.gg/intentvault">Discord</a>
<a href="https://github.com/intentvault-labs">GitHub</a>
```

---

## Images & Media

### Add Logo
Replace `IV` placeholder in header with your logo:
```typescript
<img src="/logo.svg" alt="Logo" className="w-8 h-8" />
```

### Add Hero Background Image
```typescript
<div
  className="hero-section"
  style={{
    backgroundImage: 'url(/hero-bg.png)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
>
</div>
```

### Favicon
Replace `public/favicon.ico` with your icon.

---

## Form Integration

### Contact Form Example (add to `components/CTA.tsx`)
```typescript
import { useState } from 'react';

export default function ContactForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Send to your email service (Sendgrid, Mailchimp, etc)
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full px-4 py-2 rounded-lg bg-slate-800"
      />
      <button type="submit">Subscribe</button>
      {submitted && <p>Thanks for subscribing!</p>}
    </form>
  );
}
```

---

## Analytics & Tracking

### Google Analytics
1. Create project: https://analytics.google.com
2. Get Measurement ID: `G-XXXXXXXXXX`
3. Add to `app/layout.tsx`:
```typescript
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
  strategy="afterInteractive"
/>
```

### Hotjar (Session Recording)
```typescript
<Script
  id="hotjar"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: `
      (function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:12345,hjsv:6};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
    `,
  }}
/>
```

---

## SEO Optimization

### Meta Tags (`app/layout.tsx`)
```typescript
export const metadata: Metadata = {
  title: 'Your Page Title | IntentVault',
  description: 'Page description (150 chars)',
  keywords: 'keyword1, keyword2, keyword3',
  openGraph: {
    title: 'Your Title',
    description: 'Your description',
    url: 'https://intentvault.org',
    siteName: 'IntentVault',
    images: [
      {
        url: 'https://intentvault.org/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
};
```

### Sitemap (`public/sitemap.xml`)
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://intentvault.org</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://intentvault.org/#roadmap</loc>
    <priority>0.8</priority>
  </url>
</urlset>
```

### Robots.txt (`public/robots.txt`)
```
User-agent: *
Allow: /
Disallow: /admin

Sitemap: https://intentvault.org/sitemap.xml
```

---

## Performance Tuning

### Image Optimization
```typescript
import Image from 'next/image';

<Image
  src="/hero-image.png"
  alt="Hero"
  width={1200}
  height={600}
  priority  // For above-the-fold images
/>
```

### Font Optimization
Already using system fonts + Google Inter. To add custom fonts:
```css
@import url('https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap');
```

### CSS Minification
Already handled by Next.js in production.

---

## Responsive Design

### Breakpoints (Tailwind)
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

```typescript
// Hide on mobile, show on desktop
<div className="hidden md:block">Desktop only</div>

// Responsive grid
<div className="grid md:grid-cols-2 lg:grid-cols-3">
```

---

## Dark/Light Mode

Add to `tailwind.config.ts`:
```typescript
darkMode: 'class',
```

Then use:
```typescript
<div className="dark:bg-slate-900 bg-white">
  Light mode white, dark mode slate
</div>
```

---

## Common Customizations Checklist

- [ ] Update company name (replace "IntentVault")
- [ ] Change colors to match brand
- [ ] Add your logo
- [ ] Update hero headline & subheading
- [ ] Modify problem statement
- [ ] Customize features
- [ ] Update roadmap timeline
- [ ] Adjust tokenomics (if applicable)
- [ ] Add contact form
- [ ] Set up analytics
- [ ] Configure custom domain
- [ ] Deploy to production

---

## Need Help?

- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- React: https://react.dev
- Vercel: https://vercel.com/docs

---

**Ready to deploy?** See [DEPLOYMENT.md](./DEPLOYMENT.md) for hosting instructions.
