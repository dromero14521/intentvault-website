# IntentVault Website — Spaceship Deployment Guide

Complete instructions for deploying to Spaceship + Netlify/Self-Hosted.

## Spaceship Domain Setup

**Step 1: Verify Domain Registration**
1. Go to https://www.spaceship.com
2. Log into your account
3. Find `intentvault.org` in your domain list
4. Note the nameserver details (usually auto-configured)

**Step 2: Choose Hosting Provider**

### Option A: Netlify (Recommended — Free, Easy)
1. Build the site: `npm run build && npm run export`
2. Go to https://app.netlify.com/drop
3. Drag & drop the `out` folder
4. Copy the temporary Netlify URL
5. Go to Spaceship domain settings
6. Update DNS nameservers to Netlify's:
   - `ns1.netlify.com`
   - `ns2.netlify.com`
   - `ns3.netlify.com`
   - `ns4.netlify.com`
7. Wait 24-48 hours for propagation
8. Add custom domain in Netlify > Site Settings > Domain Management

### Option B: Self-Hosted VPS (DigitalOcean, Hetzner)
1. Provision VPS ($5-20/month)
2. Deploy Next.js app (see below)
3. Update Spaceship DNS A record to your VPS IP
4. Set up SSL with Let's Encrypt

### Option C: GitHub Pages (Static Site)
1. Build: `npm run export`
2. Push `out` folder to GitHub
3. Enable GitHub Pages
4. Update Spaceship CNAME to GitHub Pages URL

---

## Recommended: Netlify Deployment (5 minutes)

### Step 1: Build Locally
```bash
cd /home/daymon/Projects/job/intentvault-website
npm install
npm run build
npm run export
# Creates 'out' directory with static site
```

### Step 2: Deploy to Netlify
```bash
# Option A: Drag & Drop (Easiest)
# 1. Go to https://app.netlify.com/drop
# 2. Drag the 'out' folder
# 3. Wait for deploy (30 seconds)
# 4. Get temporary URL (e.g., xxx.netlify.app)

# Option B: Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=out
```

### Step 3: Connect Custom Domain
1. Copy your temporary Netlify URL (e.g., `abc123.netlify.app`)
2. Go to Spaceship domain dashboard
3. Find DNS/Nameserver settings
4. Update nameservers to Netlify's:
   ```
   ns1.netlify.com
   ns2.netlify.com
   ns3.netlify.com
   ns4.netlify.com
   ```
5. In Netlify dashboard, add domain: `intentvault.org`
6. Verify DNS (Netlify will check automatically)
7. SSL auto-provisions within 5 minutes

**Timeline:** 24-48 hours for DNS propagation, but site is live immediately after Step 2.

---

## Alternative: Self-Hosted VPS + Spaceship DNS

### Step 1: Provision VPS
```bash
# Option 1: DigitalOcean
# - Create Droplet (Ubuntu 22.04, $6/month)
# - Note the IP address

# Option 2: Hetzner
# - Create Cloud Server (CX11, €4/month)
# - Note the IP address
```

### Step 2: Install & Deploy
```bash
ssh root@your-vps-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Clone & deploy
mkdir -p /var/www/intentvault
cd /var/www/intentvault
git clone https://github.com/[YOUR-USERNAME]/intentvault-website .
npm install
npm run build

# Start server
pm2 start "npm start" --name intentvault
pm2 startup && pm2 save
```

### Step 3: Nginx Reverse Proxy
```bash
sudo apt-get install -y nginx

# Create config
sudo tee /etc/nginx/sites-available/intentvault > /dev/null <<EOF
server {
    listen 80;
    server_name intentvault.org www.intentvault.org;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF

# Enable
sudo ln -s /etc/nginx/sites-available/intentvault /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 4: SSL with Let's Encrypt
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d intentvault.org -d www.intentvault.org
```

### Step 5: Update Spaceship DNS
1. Go to Spaceship domain settings
2. Add A record:
   ```
   Type: A
   Name: @
   Value: [YOUR-VPS-IP]
   ```
3. Add CNAME for www:
   ```
   Type: CNAME
   Name: www
   Value: intentvault.org
   ```
4. Wait 24 hours for propagation

---

## Spaceship DNS Configuration Reference

### For Netlify:
| Type | Name | Value |
|------|------|-------|
| NS | @ | ns1.netlify.com |
| NS | @ | ns2.netlify.com |
| NS | @ | ns3.netlify.com |
| NS | @ | ns4.netlify.com |

### For Self-Hosted:
| Type | Name | Value |
|------|------|-------|
| A | @ | YOUR_VPS_IP |
| CNAME | www | intentvault.org |

### For GitHub Pages:
| Type | Name | Value |
|------|------|-------|
| CNAME | @ | [USERNAME].github.io |

---

## Verification Checklist

- [ ] Domain registered on Spaceship
- [ ] Site built (`npm run build`)
- [ ] Deployed to chosen platform (Netlify/VPS/GitHub)
- [ ] DNS updated in Spaceship (nameservers or A record)
- [ ] SSL certificate active (HTTPS working)
- [ ] `intentvault.org` loads without errors
- [ ] Mobile responsive
- [ ] All links working (whitepaper, testnet, etc)
- [ ] Analytics configured (if applicable)

---

## Monitoring & Maintenance

### Health Checks
```bash
# Check if site is responding
curl -I https://intentvault.org

# Monitor uptime (UptimeRobot)
https://uptimerobot.com
```

### Update Content
1. Edit components locally
2. Run `npm run build`
3. Re-deploy:
   - **Netlify:** `netlify deploy --prod --dir=out`
   - **VPS:** `git pull && npm run build && pm2 restart intentvault`

### Performance Monitoring
- Netlify Analytics: Built-in (free)
- Google Analytics: Add GA_ID to code
- Lighthouse: https://pagespeed.web.dev

---

## Troubleshooting

### DNS Not Propagating
- Use: https://www.whatsmydns.net/?q=intentvault.org
- Wait up to 48 hours (usually 24)
- Check WHOIS: https://www.whois.com/whois/intentvault.org

### SSL Certificate Issues
- Netlify: Auto-renews (no action needed)
- Self-hosted: `sudo certbot renew --force-renewal`

### 404 Errors
- Netlify: Check `netlify.toml` redirects
- Self-hosted: Check Nginx config, restart: `sudo systemctl restart nginx`

### Slow Performance
- Netlify: Check CDN (automatic, no action)
- Self-hosted: Add Cloudflare in front (free plan)

---

## Timeline

| Step | Platform | Time |
|------|----------|------|
| Build locally | All | 2 min |
| Deploy to Netlify | Netlify | 1 min |
| Update DNS | Spaceship | 5 min |
| DNS propagation | All | 24-48 hours |
| **Total time to live** | | **24-48 hours** |

For self-hosted, add 30 min for VPS setup + SSL.

---

## Next Steps

1. **Choose hosting:** Netlify (easiest) or Self-hosted (more control)
2. **Build:** `npm run build && npm run export` (if Netlify)
3. **Deploy:** Upload to Netlify or VPS
4. **Update DNS:** Change Spaceship nameservers/A-records
5. **Verify:** Test `https://intentvault.org` in 24-48 hours
6. **Launch investor outreach:** Use email templates below

---

## Ready to Deploy?

```bash
# Quick check before deploying
npm install
npm run build
npm run dev  # Test locally first at http://localhost:3000
```

Once verified locally, proceed to Netlify deployment above.
