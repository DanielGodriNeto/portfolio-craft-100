# Juiz 06 — Design Tribunal Verdict (Benchmark: `exoape.com`)

## Round 2 Re-Evaluation
- **Score:** 8.1 / 10.0
- **Verdict:** RESSALVAS (7.5–8.9)

### Round 2 Verified Improvements
- **Broken Card 01 Fixed & Desktop Rail Cleared (`06-work-grid.png`, `05-koi-section.png`):** Card 01 (`Godri Browser`) now renders a clean bespoke SVG plate instead of a broken-image icon. `.section { padding: 96px 110px 96px 28px; }` clears `.chapter-rail` completely off `#koiFrameWrap` and `.project-card` on desktop.
- **Typography & Hero 3D/ASCII Polish (`01-hero-dark.png`, `03-hero-ascii.png`):** Self-hosted `Space Grotesk`, `Newsreader` italic, and `IBM Plex Mono` fonts loaded cleanly; shifting the sculpture to `x=1.85` with PMREM studio IBL creates strong focal separation on `1440×900`, and `#asciiCanvas` renders a sharp full-viewport ASCII stage.
- **Work Grid & Modal Discipline (`styles.css`, `08-case-modal-demo.png`):** `.work-grid[data-layout="grid"]` dropped outer card borders (`background: transparent; border: 0; gap: 48px`) and `#caseModal` fits comfortably within `88vh` with interactive controls.

### Remaining Gaps Keeping Score Below 9.0 (Top 3 Upgrades Needed to Beat `exoape.com`)
1. **Fix `case-media-wrap` Aspect/Crop Bug (`08-case-modal-demo.png`) & Unify Card 03–06 Art Direction (`06-work-grid.png`):**
   - In `08-case-modal-demo.png`, `.case-media-wrap` (`aspect-ratio: 16 / 9`) slices the top `"02 / POSTGRESQL 16 EXPLAIN ANALYZE"` caption of the PulseHook SVG and adds black side pillars; match container aspect ratio (`16 / 10` or `object-fit: contain`) cleanly.
   - Card 03 (`Minecraft Diamond Agent`, `assets/proof.png`) in `06-work-grid.png` is still a dense raw screenshot of another webpage, jarring against Cards 01–02's bespoke SVG plates; replace Cards 03–06 screenshots with matching editorial SVG/art plates and drop `.project-media`'s remaining `1px solid var(--border)` + `18px` radius for Exo Ape's crisp `0px` editorial edges.
2. **Fix Mobile Contrast Scrim (`10-mobile-390.png`) & ASCII Rail Collision (`03-hero-ascii.png`):**
   - On `390px` mobile (`10-mobile-390.png`), the 3D torus's white specular highlight passes directly behind `.hero-bio` (`#9aa0b4`), degrading legibility on `"PostgreSQL 16"` and `"benchmarks"`; push the sculpture lower/smaller on `< 640px` or add a subtle radial dark scrim behind `.hero-top-copy`, and tighten `.top-bar` so brand + status stay single-line.
   - In `03-hero-ascii.png`, `.chapter-rail` still sits directly on top of green ASCII dashes (`--`) on the right edge; mask/pad `#asciiCanvas` inside the `110px` right gutter.
3. **Add Scroll-Driven Work Parallax & FLIP Case Transitions (`app.js` vs. `06-exoape.md`):**
   - `#workSection` still lacks GSAP ScrollTrigger entrance reveals (`clip-path` curtains with `cubic-bezier(0.48, 0.04, 0, 1)`), opposing scroll-linked vertical drift on `.offset-col` (currently static `translateY(72px)`), and inner plate counter-parallax.
   - `#caseModal` still opens/closes via instant `hidden` toggle (`app.js`) rather than an Exo Ape-style shared-element expansion, and `#koiFrameWrap` remains a rounded grey-teal box instead of blending into `#0b0c10`.

---

## Round 1 Baseline (Archived)
- **Score:** 6.4 / 10.0 — **Verdict:** REPROVADO (broken Card 01 image, `.chapter-rail` colliding with Card 02 & Koi pond, generic `Inter` fallback, boxed cards, minimal scroll motion).
