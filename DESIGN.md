# Bible Story Now — Design system

## World
Cinematic sacred-meets-digital. Dark navy theater atmosphere with metallic gold accents. Premium consumer / Apple-adjacent biblical storytelling — not purple AI gradients, not cream+serif terracotta, not broadsheet.

## Type
- **Sora** (variable, self-hosted) — display and UI
- **Fraunces** (variable, self-hosted) — short story lines under Watch · Pause · Ask steps only

## Color
| Token | Value |
|---|---|
| bg | `#05070B` |
| navy | `#08111F` |
| panel | `#101722` |
| panelSoft | `#151E2B` |
| gold | `#D3A16E` |
| goldBright | `#F1C18E` |
| white | `#F7F4EF` |
| muted | `#9199A6` |
| border | `rgba(255,255,255,0.11)` |

## Layout
- Single `.wrap` column (`min(1120px, 100% - 40px)`)
- Section padding `clamp(56px, 6vw, 88px)`
- Hero: one composition — logo dominant, one headline, one supporting sentence, Google Play CTA, phone mockup (03-short + 04-pastor-eli peek)
- Cards only on pricing plans

## Motion
- Hero cascade entrance (opacity + translateY, staggered)
- Scroll reveal via IntersectionObserver (once)
- Gold shimmer on primary CTA hover
- Soft phone float (respects `prefers-reduced-motion`)

## Files
- `index.html` · `assets/site.css` · `assets/site.js` · `assets/fonts.css`
- Mockups as WebP + JPG fallback under `assets/img/`
