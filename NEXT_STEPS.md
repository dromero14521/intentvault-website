# IntentVault — Complete Next Steps Checklist

All-in-one checklist to take IntentVault from development to investor-funded launch.

---

## ✅ Completed

- [x] Website built (Next.js + React + Tailwind)
- [x] 8 sections designed: Hero, Problem, Solution, Features, Tech, Roadmap, Tokenomics, CTA
- [x] Professional branding & animations
- [x] Responsive mobile design
- [x] Investor pitch deck outline (12 slides)
- [x] Tokenomics framework (100M VAULT, validator staking)
- [x] Email templates (5 investor categories + follow-ups)
- [x] Spaceship deployment guide
- [x] Customization guide
- [x] Security audit framework (353+ tests passing)
- [x] Phase 1-3 crypto development complete

---

## 📋 This Week (Days 1-3)

### Day 1: Local Testing
```bash
cd /home/daymon/Projects/job/intentvault-website
npm install
npm run dev
# Open http://localhost:3000
# Verify: All sections load, no errors, mobile responsive
```

**Time:** 30 minutes  
**Deliverable:** Locally tested site ✓

---

### Day 2: Build & Deploy to Netlify
```bash
# Build
npm run build
npm run export
# Creates 'out' directory

# Deploy (choose one):
# Option A: Drag & drop 'out' folder to https://app.netlify.com/drop
# Option B: Use Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=out
```

**Result:** Get temporary Netlify URL (e.g., `abc123.netlify.app`)  
**Time:** 5 minutes  
**Deliverable:** Site live on Netlify ✓

---

### Day 3: Update Spaceship DNS
1. Log into Spaceship account
2. Find `intentvault.org` domain
3. Update nameservers to Netlify's:
   ```
   ns1.netlify.com
   ns2.netlify.com
   ns3.netlify.com
   ns4.netlify.com
   ```
4. In Netlify dashboard, add domain: `intentvault.org`
5. Netlify auto-verifies DNS

**Timeline:** 24-48 hours for DNS propagation  
**Deliverable:** Spaceship DNS updated ✓

---

## 📅 Week 2 (Days 4-7)

### Day 4-5: Content Customization

Edit these files with your specific details:

**components/Hero.tsx**
- [ ] Update headline (currently generic "Eliminate MEV")
- [ ] Update subheading
- [ ] Update stat values if different

**components/CTA.tsx**
- [ ] Update button text & links
- [ ] Add contact form OR link to email

**components/Footer.tsx**
- [ ] Add real social links (Twitter, Discord, GitHub)
- [ ] Add real email address
- [ ] Add real docs/whitepaper links

**All components**
- [ ] Replace [LINK] placeholders with actual URLs
- [ ] Update company name if rebranding further
- [ ] Update contact email

**Time:** 1-2 hours  
**Deliverable:** Customized content ✓

---

### Day 6: Verify DNS Live
```bash
# Check if DNS is propagated
curl -I https://intentvault.org

# Should return 200 OK with proper redirects
# If not, wait another 24 hours
```

**Deliverable:** `https://intentvault.org` resolves ✓

---

### Day 7: Set Up Email & Analytics

**Email:**
1. Create email domain: `team@intentvault.org` via Netlify DNS
2. Set up email forwarding to your personal inbox
3. (Optional) Use Google Workspace or Mailgun for custom domain email

**Analytics:**
1. Create Google Analytics property
2. Get Measurement ID: `G-XXXXXXXXXX`
3. Add to `app/layout.tsx`:
   ```typescript
   <Script src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`} />
   ```
4. Re-deploy: `netlify deploy --prod --dir=out`

**Deliverable:** Email working, analytics tracking ✓

---

## 📊 Week 3: Investor Outreach Begins

### Day 8-10: Prepare Outreach Materials

- [ ] Download 5 email templates from `INVESTOR_OUTREACH.md`
- [ ] Customize with your details:
  - [ ] Your name, title, email, phone
  - [ ] Link to intentvault.org
  - [ ] Link to GitHub repo
  - [ ] Link to pitch deck
  - [ ] Link to testnet
- [ ] Create 3-5 investor lists:
  - [ ] L2 protocols (Arbitrum, Optimism, Solana)
  - [ ] DEX protocols (dYdX, Curve partners)
  - [ ] VCs (a16z crypto, Polychain, Dragonfly)
  - [ ] Angels (protocol founders, validators)
  - [ ] Strategic partners

**Time:** 3-4 hours  
**Deliverable:** Personalized email templates ✓

---

### Day 11-14: Begin Warm Outreach

**Phase 1: L2 & DEX Partnerships**
- [ ] Identify 20 protocol contacts
- [ ] Personalize Template 3 (Strategic Partners)
- [ ] Send 2-3 per day
- [ ] Track responses

**Metrics to expect:**
- Open rate: 25-30%
- Response rate: 10-20%
- Meeting booking: 50% of responders

**Time:** 30 minutes/day for outreach  
**Deliverable:** 20+ partnership outreach emails sent ✓

---

## 💰 Week 4: Investor Outreach

### Day 15-21: Target VCs & Angels

**Phase 2: Seed-Stage Investors**
- [ ] Identify 30 VC contacts
- [ ] Personalize Template 2 (VC/Seed Investors)
- [ ] Include deck + financials
- [ ] Send 3-4 per day

**Phase 3: Follow-Ups**
- [ ] Day 3 follow-up on non-responders
- [ ] Day 7 final follow-up
- [ ] Track all responses

**Expected outcomes:**
- 3-5 initial meetings
- 1-2 serious conversations
- 0-1 term sheets by end of month

**Deliverable:** 30+ investor emails sent, 3+ meetings booked ✓

---

## 🔄 Ongoing (Weeks 2+)

### Content Updates
- Update hero section with wins/partnerships as they land
- Add press mentions to footer
- Add partner logos as teams join
- Update roadmap when hitting milestones

### Social Media
- [ ] Create Twitter account: @IntentVault
- [ ] Create Discord server
- [ ] Post testnet updates weekly
- [ ] Share major partnerships
- [ ] Live-tweet milestones

### Community Building
- [ ] Discord role structure (validators, solvers, users)
- [ ] Weekly community calls (Thursdays, 3pm UTC)
- [ ] Validator cohort program (first 10 join for free)
- [ ] Bug bounty program ($1K-$10K per critical issue)

---

## 📈 Success Metrics (By End of Month)

| Metric | Target | Current |
|--------|--------|---------|
| Website live | ✓ | Pending DNS |
| Daily active users | 100+ | TBD |
| Testnet validators | 10+ | TBD |
| Protocol partnerships | 3+ | 0 |
| VC meetings | 5+ | 0 |
| Seed round progress | 1+ term sheet | Preparing |

---

## 🚨 Potential Blockers & Solutions

| Blocker | Solution | Timeline |
|---------|----------|----------|
| DNS not propagating | Wait 48 hours, check whatsmydns.net | 24-48h |
| SSL cert issues | Netlify auto-renews (no action) | 5 min |
| Slow load time | Enable Netlify CDN, compress images | 1 hour |
| Email bouncing | Configure SPF/DKIM for domain | 30 min |
| Low open rates | Improve subject lines, personalize more | Ongoing |
| No meetings booked | Follow up aggressively, adjust pitch | Ongoing |

---

## 💡 Pro Tips

1. **DNS:** Use https://www.whatsmydns.net to monitor propagation
2. **Email:** Send from `team@intentvault.org` (more professional)
3. **Follow-ups:** Set calendar reminders for 3-day and 7-day follow-ups
4. **Meetings:** Record video calls with permission for team review
5. **Tracking:** Use Airtable or Notion to track all outreach + responses
6. **Content:** Update website weekly with new partnerships/milestones
7. **Networking:** Get warm intros via founders/VCs you know
8. **Pitch:** Lead with numbers ($673M MEV), not technology
9. **Deck:** Keep slide 1 = problem statement, slide 2 = IntentVault solution
10. **Timing:** Send emails at 9am-12pm recipient's local time

---

## 📞 Support Links

| Need | Resource |
|------|----------|
| Netlify issues | https://support.netlify.com |
| Next.js help | https://nextjs.org/docs |
| DNS help | https://www.whatsmydns.net |
| Email deliverability | https://mxtoolbox.com |
| SEO check | https://pagespeed.web.dev |

---

## 📝 Timeline Summary

```
Week 1:  Test locally → Deploy to Netlify → Update DNS
Week 2:  Customize content → Verify DNS live → Setup analytics
Week 3:  Prepare materials → Begin warm outreach (protocols)
Week 4:  Investor outreach → Follow-ups → Schedule meetings
Week 5+: Close seed round → Launch testnet → Scale community
```

**Total time to investor conversations:** 3-4 weeks  
**Total time to seed term sheet:** 6-8 weeks  
**Total time to mainnet launch:** 6 months

---

## 🎯 End Goal

By end of Month 2:
- ✓ Website live at intentvault.org
- ✓ 20+ protocol partnerships interested
- ✓ 5+ VC/angel meetings completed
- ✓ 1+ term sheets in discussion
- ✓ Testnet live with 10+ validators
- ✓ Community 100+ members strong

By end of Month 6:
- ✓ Seed round closed ($3-5M)
- ✓ Mainnet launched on 5 chains
- ✓ 50+ validators, $50M+ TVL
- ✓ 10+ protocol integrations
- ✓ Token launch & staking live
- ✓ Series A conversations begin

---

## 🚀 Let's Go!

You have everything you need:
1. ✅ Production website
2. ✅ Investor pitch deck outline
3. ✅ Email templates (5 categories)
4. ✅ Tokenomics framework
5. ✅ Deployment instructions
6. ✅ Crypto architecture complete (353+ tests)

**This week:** Deploy site to intentvault.org  
**Next week:** Update content & customize emails  
**Week 3:** Begin investor outreach  
**Week 6:** Seed round conversations  
**Month 6:** Mainnet launch

---

**Questions or blockers?** Let me know—I'm here to help.

**Status:** Ready to execute ✓
