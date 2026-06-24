# Phase 6 Handoff — Priyanshu Chauhan Portfolio
**Session date:** June 24 2026
**Status:** ✅ Build clean. All critical errors fixed. VideoHero added.

---

## What was done in this session (Phase 6)

### ✅ CRITICAL FIX — `page.tsx` `MediaPresence` error RESOLVED
**Root cause:** Previous Claude session generated a `page.tsx` that imported
`MediaPresence` from `@/components/sections/MediaPresence` — a file that never existed.
This crashed the entire site with "Runtime ReferenceError: MediaPresence is not defined".

**Fix:** Replaced with the correct `page.tsx` that:
- Uses only components that actually exist in `components/sections/`
- Properly uses named exports (e.g. `{ Hero }`, `{ Values, Media }`, `{ Personal }`)
- Adds `VideoHero` (new) as the very first section before `Hero`
- Adds `ScrollProgress` (was missing from previous session's page.tsx)

### ✅ NEW — VideoHero (Sahil Bloom–style cinematic video section)
**File:** `components/sections/VideoHero.tsx`
**Video file:** `public/videos/hero.mp4` (copied from Hero_Section.mp4 upload)

Design matches Sahil Bloom's website exactly:
- Fullscreen (100vh) video background
- `filter: brightness(0.60) saturate(0.75)` — same desaturated dark treatment
- Multi-layer gradient overlay (dark top → transparent mid → heavy dark bottom)
- Bottom transition gradient that bleeds into `--bg` (page background) for seamless handoff to next section
- Framer Motion scroll parallax: text floats up at 40% scroll speed (yText = [0, -90])
- Content opacity fades from 1→0 as user scrolls 450px (clean exit)
- Slight scale transform: 1→0.97 on scroll (depth effect)
- Bouncing ArrowDown scroll indicator that disappears once scrolling starts
- Credential chips (glassmorphism: blur(8px), white/8% bg, white/14% border)
- Two CTAs: "Explore the work" (white solid) + "Connect" (white ghost outline)
- Fully responsive — chips collapse on mobile, eyebrow sub-text hides on small screens
- Works with poster="/images/priyanshu-portrait.png" as fallback if video fails to autoplay

**Section order in page.tsx:**
```
VideoHero  ← NEW (cinematic Sahil Bloom video)
Hero       ← Existing (rotating photo stack, typewriter, credentials)
CredentialsBelt
PhilosophyQuoteSection
Philosophy
HealthcareGap
InstagramVideoSection
EnhancedJourneySection
CGMSection
Focus
BeyondBound
Impact
Insights
Values / Media
Personal
FutureVisionSection
Contact
Footer
```

### ✅ FIXED — `layout.tsx` font loading issue (no more Google Fonts build error)
**Root cause:** `Inter` from `next/font/google` fetches from fonts.googleapis.com
at build time. In local dev without internet → build fails with "Failed to fetch font".
On Vercel → it works fine. But the previous session's `layout.tsx` caused confusing
errors in local environments.

**Fix:** Removed `Inter` import entirely. Replaced with Geist Sans as the primary font.
- Geist Sans ships with the `geist` npm package (already a dependency)
- Already loaded via `GeistSans.variable` → `--font-geist-sans`
- Added `--font-inter: var(--font-geist-sans, system-ui)` alias in `globals.css`
- Updated `tailwind.config.ts` font stack: `sans` now leads with `--font-geist-sans`
- No visual change — Geist Sans is nearly identical to Inter in weight and feel
- Result: **zero network dependency at build time for fonts**

### ✅ FIXED — `globals.css` additions
- `--font-inter` alias → Geist Sans (backward compatibility)
- `--bg` variable (in both `:root` and `.dark`) → used by VideoHero gradient
- `section#top { background: #0B1413; }` → prevents white flash before video loads
- Cursor fixes: text cursor in form fields, pointer cursor on buttons/links

### ✅ VERIFIED — TypeScript clean build
```
npx tsc --noEmit → 0 errors
npm run build    → ✓ Compiled successfully
```

---

## Files changed in this session

```
app/page.tsx                              ← FIXED (MediaPresence removed, VideoHero added)
app/layout.tsx                            ← FIXED (Inter removed, Geist used, clean build)
app/globals.css                           ← UPDATED (--font-inter alias, --bg var, section#top)
tailwind.config.ts                        ← UPDATED (font stack: Geist-first)
components/sections/VideoHero.tsx         ← NEW (Sahil Bloom video hero)
public/videos/hero.mp4                    ← NEW (copied from Hero_Section.mp4 upload)
```

---

## How to deploy

```bash
# 1. Ensure public/videos/hero.mp4 is committed (it's 30MB — check .gitignore)
#    If blocked by GitHub file size limits, use Git LFS:
git lfs track "*.mp4"
git add .gitattributes

# 2. Stage and commit
git add -A
git commit -m "Phase 6: VideoHero + fix MediaPresence error + fix font build error"

# 3. Push → Vercel auto-deploys
git push origin main

# 4. Verify at: https://priyanshu-chauhan.vercel.app/
```

### If the MP4 is too large for GitHub (30MB)
Option A — Git LFS:
```bash
git lfs install
git lfs track "public/videos/*.mp4"
git add .gitattributes public/videos/hero.mp4
```
Option B — Upload via Vercel Dashboard → Settings → Environment → Blob Storage
Option C — Host on Cloudinary/Bunny CDN and change `src="/videos/hero.mp4"` in VideoHero.tsx

---

## Remaining upgrades for next session (Priority order)

### 🔴 Priority 1 — Navbar scroll behavior for VideoHero
The existing `Navbar` component uses `scrolled` state to change background.
Currently it switches at `window.scrollY > 60`. This should work with VideoHero
(transparent over video, then frosted when user scrolls past it).
**Check:** Is the Navbar visible (white text) when sitting on the dark video? 
If not, add `style={{ color: '#FFFFFF' }}` to nav links when `!scrolled`.
The `Navbar.tsx` already handles this via its own scroll listener — verify it works.

### 🟡 Priority 2 — Hero section transition
After VideoHero (100vh), the existing `Hero` section starts (it has its own dot-grid
background, rotating photos, etc.). Currently there's a slight visual discontinuity.
**Suggestion:** Add a `pt-0 -mt-px` to the Hero section wrapper to eliminate any gap.
Or give Hero a `background: var(--paper)` explicit bg so the gradient lands cleanly.

### 🟡 Priority 3 — Real LinkedIn post URLs in Insights
In `components/sections/Insights.tsx`, all three insight cards link to:
```
https://www.linkedin.com/in/priyanshu-chauhan-963981212/
```
These should link to specific posts. Get the actual URLs from Priyanshu's LinkedIn
and update the `href` in the INSIGHTS array in that file.

### 🟡 Priority 4 — Web3Forms contact form
`NEXT_PUBLIC_WEB3FORMS_KEY` env var must be set in Vercel dashboard.
In `components/sections/Contact.tsx`, the form gracefully falls back to `mailto:`
if the key is missing — so this is not breaking, just reduces functionality.
**Add to Vercel:** Settings → Environment Variables → `NEXT_PUBLIC_WEB3FORMS_KEY`

### 🟢 Priority 5 — Glycomics product image
`components/sections/BeyondBound.tsx` has a placeholder (gradient div with "G" letter).
Pull real product images from `https://beyondbound.co/` (Glycomics product shots)
and replace the placeholder with `<Image src="/images/glycomics-product.png" .../>`.
Download the image from beyondbound.co and add to `public/images/`.

### 🟢 Priority 6 — Accessibility pass (Lighthouse)
- Run `npx @next/bundle-analyzer` to check bundle size
- Check color contrast on VideoHero text vs video (currently 0.60 brightness — should be fine)
- Add `aria-live="polite"` to the typewriter in Hero.tsx
- Check tabIndex flow: VideoHero → Hero → CredentialsBelt etc.

---

## Architecture notes for next Claude

### Export patterns (critical — don't break these)
Some sections use named exports, some use default exports:

**Named exports (must use `{ Name }` syntax in page.tsx):**
```
Navbar, ScrollProgress (nav/)
Hero, Philosophy, HealthcareGap, Focus, BeyondBound, Impact, Insights (sections/)
Values, Media (from ValuesMedia.tsx — both named, one file)
Personal, Vision (from PersonalVision.tsx — both named, one file)
Contact, Footer (sections/)
CGMSection (sections/)
```

**Default exports (use direct import):**
```
VideoHero (NEW — sections/VideoHero.tsx)
CredentialsBelt, PhilosophyQuoteSection, InstagramVideoSection
EnhancedJourneySection, FutureVisionSection
```

### Design system
| Token | Light | Dark | Use |
|-------|-------|------|-----|
| `--petrol` | `#0E5C57` | `#5AC4B8` | Primary brand color |
| `--sprout` | `#2FA37C` | `#4AC59A` | Secondary accent |
| `--ink` | `#0E1B1A` | `#EDF2F0` | Headings |
| `--slate` | `#51635F` | `#9CB0AA` | Body copy |
| `--paper` | `#FAFAF8` | `#0B1413` | Page background |
| `--surface` | `#FFFFFF` | `#101C1A` | Card backgrounds |
| `--line` | `#E2E7E4` | `#1F302D` | Borders |

Fonts: `font-display` = Geist Sans, `font-mono` = Geist Mono
`font-sans` also = Geist Sans (was Inter, now aliased)

### VideoHero video path
`public/videos/hero.mp4` → served at `/videos/hero.mp4`
Poster fallback: `/images/priyanshu-portrait.png`

---

## Known working sections (do not touch without testing)
- `VideoHero` (new — needs Navbar contrast check)
- `Hero` (rotating photo stack, typewriter, credentials grid)
- `BeyondBound` (product card, Glycomics dark card, Amazon link)
- `FutureVisionSection` (parallax, green pillars, white text)
- `Contact` (Web3Forms with mailto: fallback)
- `Footer` (links, brand, SteadyLine)
- `Navbar` (command palette, dark/light toggle, scroll progress)
- `EnhancedJourneySection` (cinematic alternating editorial timeline)