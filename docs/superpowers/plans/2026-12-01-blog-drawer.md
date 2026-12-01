# Blog Drawer Implementation Plan

**Goal:** Choose posts in a lateral panel and navigate to full articles.
**Architecture:** Build cards from published blog metadata; initialize a small UI controller using the shared layers controller. No playback APIs are called.
**Tech Stack:** Existing Node build, ES modules, HTML/CSS, jsdom tests.
**Spec:** docs/superpowers/specs/2026-12-01-blog-drawer-design.md

## Global Constraints
- Preserve article URLs, site base paths, and ongoing media while browsing cards.
- Reuse the right-hand drawer style; mobile uses full width.

## Review Focus
- Opening another layer closes this panel and resets expanded state.
- Escape, backdrop and close restore focus without changing media.
- Articles for a different city must not remain prioritized after city changes.
- Build-generated links respect subpath hosting and include only published posts.
- No JavaScript keeps the original blog link usable.

## Tasks
- [x] Add failing tests for rendered cards, layer state, focus, Escape and current-city ordering.
- [x] Add build-time card renderer, drawer markup, UI controller, shared layer integration and styles.
- [x] Run behavior tests, existing blog/menu/core/architecture checks, full static build and SEO validation.
- [ ] Review changes, publish via GitHub and verify the icon-to-drawer-to-article flow on the live site.

## Verification record

Behavior tests, existing blog/menu/core/async/architecture/startup tests, build output validation and SEO checks passed. Independent review identified a prefixed srcset issue; reproduced in a /preview build, corrected insertion order, and verified href, src and srcset receive that prefix exactly once. Root deployment rebuilt and checked afterward.
