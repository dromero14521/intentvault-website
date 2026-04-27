# IntentVault Website — Deployment Guide

Complete instructions for deploying the IntentVault Labs website to production.

## Quick Start (Vercel — Recommended)

**Step 1: Push to GitHub**
```bash
cd intentvault-website
git init
git add .
git commit -m "Initial commit: IntentVault website"
git remote add origin https://github.com/[YOUR-USERNAME]/intentvault-website.git
git push -u origin main
```

**Step 2: Deploy via Vercel**
1. Go to https://vercel.com/new
2. Select "Next.js" framework
3. Import your GitHub repository
4. Click "Deploy"
5. Wait 2-3 minutes for build

**Step 3: Connect Custom Domain**
1. In Vercel dashboard, go to project Settings > Domains
2. Add domain: `intentvault.org`
3. Choose "External DNS provider"
4. Add these DNS records to your registrar (Namecheap, Spaceship, etc):
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   
   Type: A
   Name: @
   Value: 76.76.19.132
   ```
5. Wait 24-48 hours for DNS propagation

**Step 4: SSL Certificate**
- Vercel auto-provisions free SSL via Let's Encrypt
- HTTPS enabled within 5 minutes of DNS setup

---

## Alternative: Deploy to Netlify

**Step 1: Build**
```bash
npm run build
npm run export  # creates 'out' directory
```

**Step 2: Deploy**
1. Drag & drop `out` folder to https://app.netlify.com/drop
2. Or connect GitHub: https://app.netlify.com/start

**Step 3: Add Custom Domain**
- Settings > Domain management
- Add custom domain: `intentvault.org`
- Update DNS records (similar to Vercel)

---

## Self-Hosted on VPS (DigitalOcean, Hetzner, etc)

**Step 1: Server Setup**
```bash
# SSH into server
ssh root@your-vps-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Create app directory
mkdir -p /var/www/intentvault
cd /var/www/intentvault
```

**Step 2: Deploy Code**
```bash
# Clone repository
git clone https://github.com/[YOUR-USERNAME]/intentvault-website.git .

# Install dependencies
npm install

# Build
npm run build

# Start with PM2
pm2 start "npm start" --name intentvault
pm2 startup
pm2 save
```

**Step 3: Nginx Reverse Proxy**
```bash
sudo apt-get install -y nginx

# Create nginx config
sudo cat > /etc/nginx/sites-available/intentvault << 'EOF'
server {
    listen 80;
    server_name intentvault.org www.intentvault.org;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/intentvault /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**Step 4: SSL with Let's Encrypt**
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d intentvault.org -d www.intentvault.org
```

**Step 5: Firewall**
```bash
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

---

## Performance Monitoring

### Vercel Analytics
- Automatically enabled
- Dashboard: https://vercel.com/[project]/analytics

### Google Analytics
Add to `app/layout.tsx`:
```typescript
import Script from 'next/script';

<Script
  src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`}
  strategy="afterInteractive"
/>
<Script
  id="google-analytics"
  strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'GA_MEASUREMENT_ID');
    `,
  }}
/>
```

### Sentry Error Tracking
```bash
npm install @sentry/nextjs
```

Then follow Sentry setup wizard.

---

## Domain Registration & Management

### Option 1: Namecheap (Recommended)
1. Go to https://www.namecheap.com
2. Search for `intentvault.org`
3. Add to cart, checkout (~$11/year)
4. Update nameservers to:
   - For Vercel: Use Vercel's nameservers
   - For Netlify: Use Netlify's nameservers
   - For self-hosted: Use your DNS provider (Cloudflare, etc)

### Option 2: Spaceship
1. Go to https://www.spaceship.com
2. Search, purchase
3. Update nameservers (same as above)

### Option 3: Cloudflare (DNS + CDN)
1. Register domain elsewhere
2. Add Cloudflare as DNS provider
3. Benefits:
   - Free SSL
   - 200+ edge locations
   - DDoS protection
   - Page rules

---

## CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

---

## Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://intentvault.org
NEXT_PUBLIC_GA_ID=UA-XXXXXXXXX-X
DISCORD_INVITE=https://discord.gg/intentvault
GITHUB_REPO=https://github.com/intentvault-labs/protocol
```

---

## Rollback Procedure

**Vercel:**
1. Dashboard > Deployments
2. Find previous successful deployment
3. Click "Redeploy"

**Self-Hosted:**
```bash
pm2 logs intentvault
pm2 stop intentvault
git revert [commit-hash]
npm install && npm run build
pm2 start intentvault
```

---

## Health Checks

**Uptime Monitoring:**
- Service: https://uptimerobot.com
- Check: GET /api/health (if implemented)
- Interval: Every 5 minutes

**Performance:**
- Web Vitals: https://web.dev/vitals/
- PageSpeed: https://pagespeed.web.dev

---

## Support

- **Vercel Support**: https://vercel.com/support
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

---

**Deployment Status:** ✅ Ready for production
**Estimated Time:** 10-15 minutes (Vercel) | 30-45 minutes (Self-hosted)
**Cost:** $0/month (Vercel free tier) | $5-20/month (VPS)
