# Atheryon website: IA review, refreshed

Reviewed 2026-09-24 against `dev` at `2f96d3a`, from the built `out/` (rendered text, titles, canonicals and the internal link graph of all 25 pages) plus a live check of www.atheryon.com.au.

This replaces the 2026-05-11 issue list. Almost everything in that list is gone: the old service pages redirect, `/privacy` and `/terms` exist, the "50+ programs / 10x" stats are gone, the homepage stat ($20bn+) is backed by a case on `/experience`, About has two named co-founder bios, and `/contact` posts to Formspree.

## What works now

- **The top layer is coherent.** Home, `/ma`, `/data-ai`, `/experience`, `/about`, `/contact` share one shell, one nav (`M&A SERVICES · DATA & AI · ABOUT` + Contact Us), one sector line and one voice. They pass the copy rules (no stray em dashes, no "actually", no banned fillers).
- **Proof is real and anonymised.** Eight cases on `/experience` with Context / Role / Outcome and dollar figures. That was the biggest gap in May.
- **`/ma` is the strongest page.** Four service lines, three workflows with input → output, a clear engagement model.

The problems are now almost all in the **second layer**: the function-2 depth pages (`/labs`, `/offers/*`, `/system`, `/themes/*`) written for an earlier positioning and never brought across.

---

## P0: SEO and link hygiene (small, mechanical)

### 1. Canonicals and sitemap point at a host that redirects
`metadataBase` in `src/app/layout.tsx:36` is `https://atheryon.com.au`. Live, the apex 301s to `https://www.atheryon.com.au/`. Every canonical and every sitemap `<loc>` points at a redirect, which tells search engines the preferred URL is one that never returns 200.
- [ ] Set `metadataBase` to `https://www.atheryon.com.au`.
- [ ] Rewrite `public/sitemap.xml` (and `robots.txt` / `llms.txt` if they carry the host) to `www`.

### 2. Sitemap lists the retired `/approach`
`/approach` was retired in `cbf8afd` and 301s to `/data-ai`, but it is still in `sitemap.xml`.
- [ ] Remove it. Consider a test in `tests/ia.spec.ts` that every sitemap entry builds to a page in `out/`.

### 3. `/themes` is orphaned
No page links to `/themes`. Three of its seven children (front-office-trading, treasury, entity-intelligence) are reachable only through it, so they are also orphaned. All eight are in the sitemap and live with a 200.
- [ ] Decide: link it from the depth sub-nav (next to Labs / System / Offers), or retire it with a 301 (see issue 6).

### 4. CLAUDE.md still lists `approach` as a firm-level route
- [ ] Update the Key paths section.

---

## P1: The depth layer contradicts the firm layer

### 5. Two firms on one site
The top layer presents a two-co-founder advisory firm for boards, deal teams and FS executives. The depth layer presents a software product built by one person, sold to AI labs and desk heads:
- `/labs`: "One capital-markets expert directed AI to build it", "Already inside the AI and financial-data ecosystem AI labs care about".
- `/offers`: "Three commercial paths into the Atheryon platform", with Consult described as engaging Terry.
- `/offers/consult` title: "Engage the builder — Atheryon Labs".
- `/data-ai/supply-chain`: "Atheryon's principal" (singular) and "Terence Tsakiris", where every other page says Terry and treats him as one of two co-founders.

A visitor who clicks from `/data-ai` into Labs lands in a different company. This is the main IA decision left: **is the platform a product line of the firm, or evidence for function 2?** The answer sets the depth layer's nav, voice and audience.

### 6. Unsupported numbers on `/themes`
Seven "normally takes 9–12 months → with us, 6–8 weeks" claims. Three are on themes marked **ROADMAP**, so they state a delivery time for something not yet built. `/labs` carries "Weeks vs. multi-year consultancy programmes". None trace to a case on `/experience`, and CLAUDE.md's first rule is never to invent a number.
- [ ] TODO(terry): source for each before/after figure, or remove them.
- [ ] At minimum, drop the "with us" figure from ROADMAP themes.

### 7. `/labs` names a client that `/experience` anonymises
`/labs` Flagship 01: "Same problem class I owned on CBA Markets ODS". `/experience` describes the same work as "Major Australian Bank, Institutional Banking & Markets". Either the client is named or it isn't.
- [ ] TODO(terry): confirm which, then make both pages agree.

### 8. `/labs` still names mortgages
The coverage list and §01 include "Mortgages" as a banking function. CLAUDE.md records mortgages as retired from the public site on 2026-08-12/15.
- [ ] TODO(terry): keep as a platform domain, or remove.

### 9. The same offer is described three ways
"Buy the code" is "a licensable asset … deployable into your own estate" on `/offers`, "the reference implementation as a case study or co-marketed proof point" on `/labs`, and "marketplace-bound … licensed as a reference platform, or operated under managed-service terms" on `/system`. Consult is "30-day diagnostic through to multi-quarter build" on one page and "architecture and delivery advisory for AI labs" on another.
- [ ] One definition per offer, stated on `/offers` and referenced elsewhere.

### 10. Depth pages have their own footer
Depth pages add a **Technology** column (Labs, System, Offers) that the firm pages don't show. The shell reads as two sites.
- [ ] Either one footer everywhere, or a deliberate depth footer that also shows the way back to the functions.

---

## P1: Copy rules on the depth layer

Counted on rendered text, excluding the `<title>`:

| Page | Em dashes (max 1) | Other breaches |
|---|---|---|
| `/labs` | 16 | "actually" ("What the platform actually does"); 3 corrective contrasts |
| `/labs/themes` | 12 | |
| `/system` | 7 | "production-grade"; "front-to-back"; "(not screenshots or UI gallery)"; fragment "No demoware." |
| `/offers/code` | 4 | "production-grade" |
| `/offers/prompts` | 4 | 3 corrective contrasts |
| `/themes/*` | 2 to 4 each | internal phrasing in public copy: "buyer themes", "desk-head pocket of pain" (also in the meta description) |

The firm pages are clean. One firm-page breach: `/about` §02 has two corrective contrasts ("rarely struggle because of strategy. They struggle because…" and "not by plans approved or deals signed, but by…").

- [ ] One copy pass over `/labs`, `/labs/themes`, `/system`, `/offers/*`, `/themes/*` against the CLAUDE.md rules. Best done after issue 5 is decided, since the voice may change.

---

## P2: Firm-layer polish

### 11. Sector line drifts on `/data-ai`
Home, `/ma` and the meta descriptions say "capital markets, banking, wealth and non-bank financial institutions". The `/data-ai` hero says "capital markets, banking, wealth and other regulated industries". The function-2 service lines and all three function-2 cases are markets work, so banking, wealth and NBFIs are asserted for function 2 but not shown.
- [ ] Use the canonical sector line.
- [ ] TODO(terry): is there a banking, wealth or NBFI example for function 2?

### 12. About's audience line only covers function 1
"We work with Boards, executive teams, investors, private equity sponsors and corporate development teams." These are M&A buyers. The function-2 buyers (CDO, CRO, COO, heads of markets technology) aren't named.

### 13. "Founded on a simple observation" appears twice
It opens `/ma` and About §02, with different observations. Keep it on one page.

### 14. `/data-ai` §04 carries too much
"How the function delivers" holds the approach paragraph, four delivery examples, five principles, embedded delivery and three engagement paths. That is what `/approach` used to be. The Labs / M&A / Supply Chain link cards sit unnumbered between §02 and §03.
- [ ] Split §04 into delivery examples, principles and engagement, and give the link cards a section or move them.
- [ ] The bullet "AI agents have been used to migrate from AWS to Azure." in service line 01 reads as a stray claim. Move it to an example or drop it.

### 15. "Enquiries are treated as confidential." renders twice on `/contact`
It is the subheading and the first line of the side panel (`site.ts:960` and `:1863`). Keep one.

### 16. Programme / program
`/data-ai`, `/ma` and `/experience` use "program". `/data-ai/supply-chain`, `/labs` and `/offers/consult` use "programme". Pick one. Australian government style is "program".

---

## Suggested order

1. **P0 (issues 1 to 4).** About an hour, no decisions needed.
2. **Decide issue 5.** Everything in the depth layer follows from it. If the platform is **evidence for function 2**: fold `/system` and `/themes` into `/labs`, make `/offers` one section of `/labs`, drop the separate footer, and write in third person with the firm as subject. If it is **a product line**: give it a proper home in the nav and its own clearly scoped audience, and keep it out of the firm pages' voice.
3. **Answer the TODO(terry) items (6, 7, 8, 11).** They are facts only Terry has.
4. **Copy pass on the depth layer**, then the P2 polish.
