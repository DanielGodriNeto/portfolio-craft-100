# Juiz 06 — Design Tribunal Verdict (Benchmark: `exoape.com`)

- **Score:** 6.4 / 10.0
- **Verdict:** REPROVADO (< 7.5)

## Comparative Audit (`masterpiece/` vs. `reverse-engineering/06-exoape.md`)

- **Rendered QA Failures (`05-koi-section.png`, `06-work-grid.png`):**
  - Card 01 (`Godri Browser`, `assets/ecos-da-vanguarda-cover.png`) renders a broken-image icon with exposed alt text `"Godri Browser Rust dual-engine"` on a blank `#1a1d26` frame.
  - `.chapter-rail` (`position: fixed; right: 20px; z-index: 35`) collides directly on top of the right edge of the Koi ASCII pond in `05-koi-section.png` and cuts across Card 02 (`PulseHook API`) in `06-work-grid.png`.
  - Cards 02 and 03 embed dense screenshots of another dark webpage (`projects.png`, `proof.png`), creating visual recursion instead of Exo Ape's art-directed full-bleed visuals.
- **Typography, Grid & Surface Restraint (`styles.css` vs. `06-exoape.md`):**
  - Exo Ape pairs `#0d0e13` / `#070707` / `#e0ccbb` with custom `Lausanne` (`300/400/500`), fluid `vw` scale (`17.361vw` / `10vw` / `3.611vw` / `1.667vw`), `120px` horizontal gutters (`1200px` 12-col grid, `gap: 0 32px`), and zero card borders/radii/shadows.
  - `masterpiece` falls back to `"Inter"`, caps section titles at `clamp(32px, 4.5vw, 60px)`, and wraps both `#koiFrameWrap` (`border-radius: 24px`) and `.project-card` (`border-radius: 20px`, `1px solid var(--border)`) in repetitive boxed containers.
- **Motion & Interaction Choreography (`app.js` vs. `06-exoape.md`):**
  - Exo Ape builds tension with spring-damped overshoots (`stiffness ~69, damping 11.1`), `cubic-bezier(0.48, 0.04, 0, 1)` directional reveals, continuous scroll-driven expansion, and viewport-to-card scaling transitions.
  - `masterpiece` only scrubs `#koiFrameWrap` (`scale: 0.94 -> 1`); `.project-card` elements have no ScrollTrigger entrance, no parallax image/column drift on `.offset-col`, and only a static `420ms` CSS hover lift.

---

## Top 3 Concrete Visual / Motion / Interaction Upgrades to Beat `exoape.com`

1. **Eliminate Broken Media & Fixed-Rail Collisions via Exo Ape's 120px-Gutter Editorial Grid:**
   - Fix `Godri Browser`'s broken image rendering (`06-work-grid.png`) and replace nested webpage screenshots (`projects.png`, `proof.png`) with bespoke, borderless `16:10` / `4:5` dark-room visual plates.
   - Adopt Exo Ape's `max-width: 1200px` / `120px` side-gutter desktop rhythm (`gap: 0 32px`) so `.chapter-rail` sits cleanly inside the outer margin (or collapses cleanly into the top bar / menu) and never overlaps `#koiFrameWrap` or `.project-card`.
   - Strip `.project-card` and `#koiFrameWrap` of `border: 1px solid var(--border)` and `20px–24px` pill radii; blend the Koi pond background seamlessly into `#0b0c10` / `#0d0e13` instead of a boxed grey-teal rectangle.

2. **Upgrade Typographic Scale & Scroll-Driven Editorial Motion Choreography:**
   - Replace generic `"Inter"` fallback (`styles.css:13`) with a high-character editorial grotesque + fluid `vw` hierarchy (`clamp` / `vw` display scale approaching `10vw`–`14vw` on chapter/hero statements and `~3.6vw` on section headers) paired with warmer neutral contrast (`#0d0e13` ground + `#e0ccbb`-inspired warm off-white ink accents).
   - Add GSAP ScrollTrigger masked curtain reveals (`clip-path: inset(100% 0 0 0)` -> `0%` with `cubic-bezier(0.48, 0.04, 0, 1)`), opposite-direction vertical parallax scrub between left/right `.work-grid` columns (replacing static `transform: translateY(48px)` on `.offset-col`), and inner image counter-parallax (`scale(1.12)` + `yPercent` scrub).

3. **Transform Case Open & Koi Interaction from Modal/Iframe Popups into Continuous Spatial Transitions:**
   - Replace the abrupt `caseModal.hidden = false` jump (`app.js:353`) with an Exo Ape-style FLIP / shared-element expansion where the clicked `.project-media` smoothly expands toward full-bleed while the title and metrics slide along `cubic-bezier(0.48, 0.04, 0, 1)` with spring-damped close/back affordances.
   - Upgrade `.list-preview` (`styles.css:488`) and Koi interaction to use velocity-skewed spring lerping (following cursor velocity rather than raw `clientX`/`clientY` snapping) and integrate the Koi controls directly into the editorial HUD rather than a floating dark pill inside an `iframe`.
