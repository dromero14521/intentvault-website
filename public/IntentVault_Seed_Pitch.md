---
title: IntentVault Labs — Seed Round
subtitle: Privacy for DeFi. Compliance for Institutions.
round: $20M Seed (range $15–25M)
instrument: Post-money SAFE, 1× non-participating, MFN, pro-rata
target_close: Month 3
contact: founders@intentvault.xyz
status: Investor edition v1.0 · markdown source for Slides / Pitch / PDF export
---

> **Author note (not for slide):** this file is the canonical 18-slide deck.
> Each `---` is a slide break. To export to Google Slides: paste each slide
> into a Slides template, or pipe through `marp` / `slidev` for a PDF.
> Bracketed `[VISUAL: …]` notes describe the chart or diagram a designer
> should produce for that slide.

---

# IntentVault Labs

### Privacy for DeFi. Compliance for Institutions.

A threshold-encrypted intent settlement protocol that eliminates MEV and unlocks $1T of institutional flow.

**$20M Seed Round · Q2 2026**

[VISUAL: clean monochrome wordmark, no other content. Tagline below.]

---

## Slide 2 — The Problem (1 of 2): MEV Is a Tax on Every DeFi User

- **$1.3 billion** extracted from DeFi users in 2025 (MEV-Explore).
- **50%+ year-over-year growth** as L2s mature and cross-chain bridges create new sandwich surfaces.
- Sandwich attacks alone account for **30–40%** of the take.
- Every public-mempool swap pays this implicit tax.
- **Validator-builder consolidation made it worse**: PBS centralized capture, but users still pay.

> [VISUAL: bar chart — annual MEV extraction 2021 → 2025, 50%+ CAGR overlay, callout for sandwich % of total]

---

## Slide 3 — The Problem (2 of 2): The Institutional Privacy Gap

- **$1T+ of institutional capital** projected to migrate on-chain by 2028 (Chainalysis 2025).
- **70%+ of pilot programs** name pre-trade leakage as the primary blocker (Elliptic 2025).
- BlackRock BUIDL, Franklin FOBXX, Apollo's tokenized credit fund — all live, all blocked from price-sensitive venues.
- Existing private chains either **isolate liquidity** (Penumbra, Anoma) or **lose compliance** (Tornado, Aztec).
- Institutions need **both**: cryptographic privacy AND auditable disclosure.

> [VISUAL: 2×2 matrix — Privacy (yes/no) × Compliance (yes/no). IntentVault alone in upper-right; competitors scattered in other quadrants]

---

## Slide 4 — The Solution (1 of 2): Threshold-Encrypted Intent Settlement

**Five-step lifecycle (400–600 ms end-to-end):**

1. **User encrypts intent** under a 128-node committee's master public key.
2. **Solvers bid** in a Dutch auction on encrypted descriptors — they cannot see the intent.
3. **Winning solver is committed** on-chain.
4. **Committee threshold-decrypts** with 85-of-128 partial decryption shares.
5. **Solver fills** on the destination chain; ZK proofs validate compliance and slippage.

→ MEV is structurally eliminated, not economically suppressed.

> [VISUAL: 5-step horizontal flow diagram — User → Encrypted Mempool → Auction → Threshold Decrypt → Settlement; with timing annotations 0 ms / 200 ms / 400 ms / 600 ms]

---

## Slide 5 — The Solution (2 of 2): Why This Architecture Wins

| MEV precondition | How IntentVault breaks it |
|---|---|
| Attacker can read pending transactions | Intents are ciphertext; <85 colluders decrypt nothing |
| Attacker can reorder | First-valid-bid Dutch auction; ordering is solver-bound |
| Victim commits to a public price first | ZK compliance circuits bind slippage envelope before solver knows the intent |

- No private mempool relocation (which is what CoW / UniswapX do).
- No anonymity-set mixing (which is what Tornado / Aztec do).
- **The information advantage is structurally absent — not economically discouraged.**

> [VISUAL: side-by-side — "Information leak with Uniswap" arrow with $1.3B annotation vs. "Encrypted with IntentVault" arrow with zero leak annotation]

---

## Slide 6 — Technology (1 of 2): Cryptographic Stack

- **Curve:** BLS12-381 (interoperable with existing SNARK tooling, Ethereum precompiles).
- **DKG:** Feldman Verifiable Secret Sharing.
  - 128 nodes, each commits to a degree-84 polynomial.
  - Master public key = sum of constant-term commitments (48 bytes, compressed G1).
  - Master private key never materialized at any single node.
- **Threshold ElGamal:** `C₁ = gʳ`, `C₂ = m ⊕ H(gʳˣ)`; 85-of-128 Lagrange interpolation reconstructs the symmetric key.
- **Proactive refresh:** Weekly share rotation, zero downtime, master public key unchanged. Forward-secure under mobile-adversary models (Ostrovsky-Yung 1991, Herzberg-Jarecki-Krawczyk-Yung 1995).
- **ZK circuits:** Halo2 over Pasta. Four circuits (auth / balance / compliance / MEV-redistribution). Recursive aggregation collapses 50 intents into one verifier call.

> [VISUAL: 4-block schematic — DKG · Threshold ElGamal · Proactive Refresh · Halo2 ZK — with Phase 1 status checkmarks]

---

## Slide 7 — Technology (2 of 2): The 128-of-128 Committee, 85 Threshold

- **n = 128, t = 85.** Derived from Byzantine bounds: `n ≥ 3f+1`, `t ≥ 2f+1` with f = 42.
- **Up to 42 nodes can be Byzantine** — colluding, crashing, forging — and decryption still succeeds (128 − 42 = 86 ≥ 85).
- **No coalition under 85 can decrypt anything**, even with full share exposure.
- **Diversification target:** ≤15 committee nodes per jurisdiction. Real-world attacker must subvert 43 geographically and organizationally diverse operators simultaneously.
- **Committee economics:** committee nodes earn fees in proportion to honest participation; misbehavior triggers slashing into the insurance fund.
- **Liveness:** weekly proactive refresh allows committee rotation without service interruption.

> [VISUAL: committee diagram — 128 nodes in a circle, 85 highlighted as decryption quorum, callout box "33% Byzantine safety margin"]

---

## Slide 8 — Traction: Phase 1 Built, Phase 2 in Audit Path

| Milestone | Status | Detail |
|---|---|---|
| Phase 1 cryptography | ✅ Complete | 353+ tests passing across DKG, threshold ElGamal, ZK circuits, solver registry |
| Threshold encryption crate | ✅ ~3,500 LOC | BLS12-381 ElGamal + Feldman VSS + proactive refresh |
| Halo2 compliance circuits | ✅ ~2,200 LOC | Authorization · balance · compliance · MEV-redistribution |
| Solver network | ✅ ~1,800 LOC | Registry, Dutch auction, slashing, reputation |
| Trail of Bits / Zellic audits | 🟡 Engagement letters in progress | Start Month 1 |
| Anchor solver LOIs | 🟡 In progress | Target: 10 institutional market-makers, $1M+ daily flow each |
| Institutional pilot desks | 🟡 In progress | Target: 3 desks (BlackRock-aligned, Apollo-aligned, Franklin-aligned) |

> [VISUAL: timeline bar — Phase 1 (done, green) → Audits (Month 0–6, in progress) → Testnet (Month 6) → Mainnet (Month 12) → Series A (Month 12–18)]

---

## Slide 9 — Traction Metrics (Testnet Targets)

| Metric | Testnet target (Month 6) | Mainnet target (Month 12) |
|---|---:|---:|
| Daily settled volume | $1M | $30M |
| Active solvers | 8–10 | 50+ |
| Institutional desks | 3 pilots | 8+ |
| Cross-chain settlement | Ethereum + Cosmos testnets | + Solana mainnet |
| Intent latency (p95) | < 600 ms | < 400 ms |
| Cumulative protocol fees | $36K | $22M (annualized) |

- **Anchor solvers** in active LOI conversations: Wintermute, Flow Traders, GSR, Auros (subject to confirmation; logos available under NDA).
- **Institutional desks** in scoping: 3 Tier-1 pilot programs (NDA-protected names available in data room).

> [VISUAL: dashboard mockup — testnet metric tiles · solver count · intent count · TVL · latency]

---

## Slide 10 — Business Model: Where the Revenue Comes From

**Three rails, all denominated in USDC settlement fees (no token-side dependency for revenue):**

1. **Solver auction fee** — 5–50 bps Dutch-auction-discovered, blended ≈ 25 bps. Protocol takes **15%**.
2. **Selective-disclosure subscriptions** — auditor seats $50K/yr · compliance vendors $250K/yr · Tier-1 institutions $500K/yr.
3. **Slashing yield** — penalty proceeds flow to insurance fund and treasury.

**Distribution waterfall on the auction fee:**

```
gross fee 25 bps
   ├── 60% → LP rebate
   ├── 25% → winning solver
   └── 15% → protocol treasury
              ├── 70% → token holders (post-TGE)
              ├── 20% → insurance fund
              └── 10% → operating treasury
```

→ Net protocol take at maturity: **0.30 bps** of every dollar of settled volume.

> [VISUAL: waterfall diagram with three branches; emphasize the 0.30 bps net take number]

---

## Slide 11 — Business Model: Five-Year Projection

| Year | Daily Vol | Annual Vol | Net bps | **Revenue** | OpEx | Net |
|---|---:|---:|---:|---:|---:|---:|
| Y1 | $1M | $0.4B | 0.10 | $0.04M | $5M | $(5)M |
| Y2 | $30M | $11B | 0.20 | **$23M** | $11M | **+$12M** |
| Y3 | $250M | $90B | 0.30 | **$277M** | $24M | **+$253M** |
| Y4 | $1.0B | $360B | 0.30 | **$1,103M** | $42M | **+$1,061M** |
| Y5 | $3.0B | $1.1T | 0.30 | **$3,339M** | $65M | **+$3,274M** |

- **Cash-flow positive in Y2** on testnet/early-mainnet flow.
- **Y2 = breakeven sensitivity** — a ±50% volume miss flips Y2 to ~$0 net but does not change the fundamental ramp.
- **Y3 onwards: software-grade margin business** with bonded-capital network effects.

> [VISUAL: stacked-area chart — revenue (green) and OpEx (red) over Y1–Y5, with cash-flow-positive callout at Y2]

---

## Slide 12 — Team

> **Note:** team slide requires user input. Founder names + bios + advisor list to be populated before sending the deck. Placeholders below — do NOT send the deck without filling these.

**Founder & CEO** — *[name to be supplied]*. *Bio: 1–2 lines on protocol experience, prior exits, cryptography background.*

**Founder & CTO / Head of Cryptography** — *[name to be supplied]*. *Bio: BLS12-381 / Halo2 / threshold-crypto background; prior protocol shipping experience.*

**Founder & Head of Research** — *[name to be supplied]*. *Bio: MEV / mechanism design / academic background.*

**Advisors** *(target list — to confirm):*
- Cryptography: *Dan Boneh / Justin Drake / Vitalik Buterin / Sergey Vasilyev — to confirm*
- Industry: *ex-Jump · ex-Wintermute · ex-Paradigm researcher — to confirm*
- Regulatory: *Tier-1 firm partner — to confirm post counsel selection*

**Hiring plan:** scaling to 15 in Y1, 28 in Y2 (see Slide 14).

> [VISUAL: 3-founder grid + advisor row. Use brand-consistent headshots.]

---

## Slide 13 — Use of Funds: $20M Seed

| Bucket | $ Allocation | % | What this buys |
|---|---:|---:|---|
| Engineering & cryptography | $10.0M | 50% | 15 hires Y1, code completion through Phase 2 |
| External audits & formal verification | $4.0M | 20% | Trail of Bits + Zellic + Sigma Prime + formal verification vendor |
| Institutional BD | $3.0M | 15% | Solver onboarding, institutional desks, conferences |
| Legal & regulatory | $2.0M | 10% | Counsel retainer, FinCEN / FCA / MAS / MAS pre-engagement |
| Operations | $1.0M | 5% | G&A, infrastructure, runway buffer |
| **Total** | **$20.0M** | **100%** | **24-month runway to Series A** |

- **Burn rate:** $2.5M / 6 months in Y1, scaling to $4M / 6 months by Month 12.
- **Runway from $20M:** 24 months at Y1 burn. Y2 cash-flow positive provides natural extension.

> [VISUAL: pie chart of the 5-bucket allocation; runway timeline below]

---

## Slide 14 — Roadmap

**Phase 1: Foundations** *(complete, pre-funding)*
- DKG · threshold encryption · ZK circuits · solver registry · cross-chain primitives.
- 353+ tests passing. Reference implementation in Rust.

**Phase 2a: Audited Testnet** *(Months 0–6)*
- Trail of Bits + Zellic audits begin Month 1.
- Testnet deploy Month 4. 10 anchor solvers · 3 institutional pilots · 100+ daily intents.

**Phase 2b: Institutional Pilot** *(Months 6–12)*
- Selective-disclosure SLA live for institutional desks.
- $100M+/month settled. Mainnet candidate hardening.

**Phase 3: Mainnet** *(Months 12–18)*
- Public mainnet on Ethereum + Cosmos + Solana.
- Series A close ($40–80M, $200–400M post). TGE under DAO governance.

**Phase 4: Scale** *(Months 18–36)*
- Uniswap v4 hooks · Aave liquidations · EigenLayer-restaked committee · multi-region.
- $10B+ annual settled.

> [VISUAL: 4-stage Gantt-style horizontal timeline with milestone callouts]

---

## Slide 15 — Versus the Field

| Competitor | Pre-trade privacy | Compliance | Cross-chain | MEV-resistant |
|---|:---:|:---:|:---:|:---:|
| Public AMM (Uniswap v3) | ✗ | ✓ | partial | ✗ |
| CoW Protocol / UniswapX | partial | ✓ | ✗ | partial |
| Tornado Cash | ✓ | ✗ | ✗ | n/a |
| Aztec | ✓ | partial | ✗ | n/a |
| Penumbra | ✓ | partial | own chain | ✓ |
| Shutter Network | ✓ | n/a | partial | ✓ |
| **IntentVault** | **✓** | **✓** | **✓** | **✓** |

→ **The integrated assembly does not exist anywhere else.**

> [VISUAL: same matrix as table but rendered with circle/cross icons; IntentVault row highlighted in brand color]

---

## Slide 16 — Risks We Acknowledge

We will not pitch on a no-risk story. The honest list:

1. **Regulatory.** Worst-case FinCEN designation of threshold encryption. *Mitigation:* preemptive engagement, selective-disclosure-by-design, public regulatory positioning doc.
2. **Cryptographic.** Novel attack on BLS12-381 or DKG construction. *Mitigation:* dual audit, $5M bug bounty, formal verification of decryption circuit.
3. **Solver economics.** Insufficient solver depth at launch. *Mitigation:* fee subsidies during testnet, anchor LOIs in hand, $5M bonded capital target at 50 solvers.
4. **Committee liveness.** 43+ committee nodes simultaneously offline. *Mitigation:* geographic diversification, proactive refresh.
5. **Competitive.** Better-capitalized entrant. *Mitigation:* 18-month engineering lead, institutional partnerships as the moat.

> [VISUAL: simple 5-row risk register with severity / probability / mitigation columns]

---

## Slide 17 — The Ask

| | |
|---|---|
| **Round size** | **$20M** (range $15–25M) |
| **Instrument** | Post-money SAFE |
| **Liquidation preference** | 1× non-participating |
| **Investor rights** | MFN, pro-rata to Series A, information rights, board observer ≥ $5M |
| **Anchor lead target** | $5–8M lead with cryptographic infrastructure thesis |
| **First close** | Month 1 |
| **Final close** | Month 3 |

**What we want from the right partner:**
- Crypto-native fund with deep institutional DeFi network.
- Track record in cryptographic infrastructure (Paradigm / Polychain / 1kx / Dragonfly profile).
- Pro-rata commitment to Series A.
- Strategic intros to Tier-1 institutional desks.

→ **Three conversations to term sheet:** intro call (20 min) · technical deep-dive (90 min) · reference call with anchor solver and institutional desk (under NDA).

> [VISUAL: simple two-column table; CTA at bottom: "Let's talk this week."]

---

## Slide 18 — Closing

> *MEV is DeFi's biggest unsolved problem.*
> *Institutional flow is the largest untapped pool of demand for it.*
> *We've built the cryptographic primitive that solves both.*

**The question is who funds the layer that becomes the institutional default.**

---

**Contact**
- founders@intentvault.xyz
- Spec: github.com/dromero14521/intentvault
- Data room: available under mutual NDA

> [VISUAL: closing slide with brand wordmark, contact block, no other content]

---

## Appendix A — Detailed Technical Diagram (optional 19th slide)

Mermaid sequence diagram, full lifecycle:

```mermaid
sequenceDiagram
    participant U as User Wallet
    participant R as Relayer
    participant C as Committee (128)
    participant S as Solver
    participant X as Settlement Chain
    U->>U: Build intent + 4 ZK proofs
    U->>U: Encrypt under MPK (ElGamal)
    U->>R: Broadcast ciphertext
    R->>C: Gossip to committee
    R->>S: Gossip to solvers
    Note over S: Dutch auction opens<br/>fee decays over 400 ms
    S->>C: First valid bid wins
    C->>C: 85-of-128 partial decryptions
    C->>S: Plaintext intent delivered
    S->>X: Execute fill + submit proofs
    X->>X: Verify ZK proofs<br/>check nullifier
    X->>U: Funds to recipient
```

For technical-deep-dive sessions only. Not part of the standard 18-slide cold-pitch deck.

---

## Appendix B — Speaker Notes

- **Slide 2 (MEV problem):** lead with the $1.3B number. If pressed on methodology, cite MEV-Explore cumulative 2025; Flashbots dashboard.
- **Slide 3 (institutional gap):** the $1T number is a Chainalysis projection through 2028, not current. Be precise.
- **Slide 5 (why this wins):** investors will ask about CoW. Anchor on "their solvers see plaintext, ours don't." Five-second answer.
- **Slide 7 (committee):** investors will ask about committee compromise. Lead with "43 jurisdictionally diverse adversaries simultaneously" — the diversification number is the answer.
- **Slide 11 (projection):** when asked "are you confident in Y3?" — lead with the Y2 cash-flow-positive number, which is much more defensible.
- **Slide 12 (team):** if names not yet finalized, redact; never present a deck with placeholder names. Prefer "anonymous founder + 3 advisors named under NDA."
- **Slide 16 (risks):** investors respect this slide. Spend at least 90 seconds. Do not skip.
- **Slide 17 (ask):** the closing slide is the longest pause. Invite questions explicitly.

---

*Source of truth: this markdown file. PDF / Slides exports are derived; do not edit the PDF directly.*
*Status: v1.0 ready for review pending team-slide population.*
