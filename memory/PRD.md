# SniperX Landing Page PRD

## Original Problem Statement
Build a landing page introducing SniperX: The Smartest Way to Trade Solana. Present SniperX as a live intelligence terminal for Solana traders inside Telegram, covering smart money wallet monitoring, KOL scout and clustering alerts, momentum validation, early runner detection, live PNL tracking, wallet intelligence, runner lifecycle updates, referral rewards, NFT whitelist access, Telegram mini app command center, secure wallet connection, rewards and points, trading terminal integration, tiers and rankings. Include Telegram and Terminal links, note that SniperX is 100% free during active development, and highlight Frontier Hackathon via legends.fun Top 12 plus Product of the Week on legends.fun.

## Architecture Decisions
- Frontend-only one-page React landing page using existing app shell.
- No backend changes required for current landing page scope.
- Tactical dark terminal visual language guided by `/app/design_guidelines.json`.
- External CTA links are direct anchors: Telegram and Terminal.
- Generated visual assets from the design brief are used because no attached user assets were available in the job.

## User Personas
- Solana trader seeking cleaner early signals and less call spam.
- Telegram-native crypto user wanting a fast command center.
- Early SniperX community member interested in rewards, referrals, rankings, and whitelist access.

## Core Requirements
- One-page project presentation for SniperX.
- Premium tactical crypto visual direction.
- Clear explanation of ecosystem features and Telegram mini app.
- Social proof for legends.fun recognition.
- Free active-development access and early-user benefits.
- Working CTAs to Telegram and Terminal.
- Mobile-responsive layout with no horizontal overflow.

## Implemented — 2026-05-26
- Built complete SniperX landing page in `/app/frontend/src/App.js`.
- Added tactical terminal styling, responsive layouts, custom typography, proof strip, core feature grid, mini app section, edge section, early access benefits, and footer in `/app/frontend/src/App.css` and `/app/frontend/src/index.css`.
- Added data-testid attributes for interactive and critical user-facing elements.
- Verified frontend with lint, Playwright screenshot checks, CTA link validation, anchor navigation, and testing agent review.

## Validation
- JavaScript lint passed.
- Playwright self-check passed on desktop and mobile.
- Testing agent frontend review passed with 100% success for requested checks.
- No mocked APIs are used.

## Prioritized Backlog
### P0
- None for current one-page landing page scope.

### P1
- Add official SniperX logo and brand assets when available.
- Add live product screenshots from the actual Telegram mini app or terminal.
- Add concise risk/disclaimer copy if needed for public-facing trading audience.

### P2
- Add animated market feed demo or embedded product video.
- Add community stats when real metrics are available.
- Add FAQ section for beta access, NFT whitelist, and rewards mechanics.

## Next Tasks
- Replace generated visuals with official SniperX assets if provided.
- Add real metrics/testimonials once available.
- Consider a lightweight conversion analytics plan for Telegram and Terminal clicks.


## Implemented — 2026-05-26 Professional Visual Redesign
- Replaced the prior high-effect/AI-looking visual layer with a restrained professional fintech/SaaS direction based on researched references.
- Added `lightweight-charts` TradingView-style candlestick product preview as the main hero visual.
- Removed legacy duplicated CSS and consolidated the landing page styling into a clean, maintainable professional design system.
- Preserved all project details, CTA links, proof points, core features, Mini App details, early access benefits, and responsive behavior.
- Validated with lint, Playwright screenshots, and testing agent review; no mocked APIs or broken frontend flows.

## Current Notes
- The hero chart is a static illustrative product preview for the landing page, not a live market data feed.
- Official SniperX brand assets/product screenshots can replace the illustrative UI once provided.


## Implemented — 2026-05-29 NFT Mint Embed
- Added a professional NFT collection mint section with LaunchMyNFT integration.
- Configured ownerId `51HRy1LwN7CaokzJNmqShR11Pv8E3w82rgFih4yUhJST` and collectionId `tPytccagWwD81DF9IRJH`.
- Embedded LaunchMyNFT mint counter and mint button in an isolated iframe to prevent third-party script errors from breaking the landing page.
- Added NFT navigation anchor and responsive styling.
- Verified desktop/mobile visibility, iframe render, owner/collection config, existing chart, and CTA links.

## Current Notes
- LaunchMyNFT iframe renders the live mint UI and is not mocked.
- The third-party iframe may log Firebase AppCheck console noise in preview, but testing confirms it does not break the page or mint UI rendering.
