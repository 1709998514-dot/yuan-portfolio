# Yuan Yaqing — Marketing Portfolio

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173/`).

## Portfolio refinement

- Chinese typography uses macOS / Windows system font fallbacks; the page no longer depends on an external Google Fonts request. Heading line-height, tracking, and overflow behavior were adjusted to keep complete glyphs visible.
- The scrolling visual strip now uses three complete phone-case product visuals in blue, black, and silver colorways. All images use matching square frames and `contain` rendering, so the full product composition remains visible.
- Project cards and detail galleries display complete images rather than cropping product content.
- The CES 2027 case study separates company exhibition background, the five original English quotation-PPT pages, and the English tablet-case model-list preview.
- The model-list preview visibly presents the 22 source records and selected columns. The original workbook contains all 11 columns and is available as an XLSX download.
- The original PPTX and XLSX files are included under `public/resources/` and linked in the CES case study. No PDF model-list preview is provided.

## Accuracy and privacy

The CES registration letter belongs to the company representative, not the portfolio owner. The site labels it as company exhibition background material and redacts the registrant's personal details, confirmation number, phone number, and accommodation details. The model-list preview reproduces selected fields from the supplied workbook; the original Excel workbook is included for full inspection.


## New content projects added

- Project 04 now documents domestic and overseas social media operations with original account and content screenshots for Xiaohongshu, Douyin, WeChat Channels, Instagram, YouTube, and Facebook. Platform figures are explicitly treated as screenshot-time records, not live metrics. YouTube's strongest supplied Shorts screenshot shows 7.6K views.
- Project 05 is a separate WeChat Official Account case study, including the account dashboard, article archive, article performance, and a representative product article. The supplied dashboard shows 12 original posts and 56 total users; the representative company-introduction article is linked in the case study.
- The outdated University Partnership Program case is excluded from the portfolio.


## Hero background reel

- Added a 15.5-second, 1920×1080 H.264 MP4 at `public/videos/portfolio-hero-reel.mp4`.
- The hero plays it muted, inline, and on loop, with `phone-case-hero.jpg` as the poster fallback.
- The original reel has been replaced with a restrained, abstract blue-black corridor light animation. It contains no portfolio screenshots or product collages and does not imply on-site event footage.
- The reel is intentionally silent and uses a dark overlay so the existing headline remains readable.

## Final content adjustments

- The headline metrics now show RMB 3M+ in cumulative orders from newly developed customers, 35+ average new leads per month, six content platforms, and 56 WeChat Official Account users.
- The single-video view-count ranking and low-signal view metric have been removed. Social media evidence now focuses on platform coverage, content formats, and account operations.
- The outdated University Partnership Program is not included.

## Asset integration (December 2026)

- `vite.config.ts` uses a relative `base: './'` so every image, video, and download opens correctly whether the site is served from the domain root, a GitHub Pages subpath (`/yuan-portfolio/`), or any local preview folder. This is what previously left many image areas blank after download.
- Added `src/vite-env.d.ts` so `import.meta.env.BASE_URL` type-checks and `npm run build` completes without errors.
- The scrolling highlight strip now shows the three complete phone-case product visuals (blue, black, silver) instead of cropped website screenshots.
- The social-media case study includes the Xiaohongshu vertical content screenshot; the WeChat case study now shows all four supplied article screenshots in a 2×2 grid.
- Added a local SVG favicon so the browser no longer requests a missing `favicon.ico`.
