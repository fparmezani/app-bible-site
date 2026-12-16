# Bible Story Now

## Product
Premium consumer app that presents Bible stories as cinematic vertical shorts. Unique feature: **Ask Pastor Eli** — pause mid-story and ask questions (voice/text); an AI pastoral guide answers in the context of the scene.

## Audience
English-speaking faith-curious and Christian consumers who already watch short-form video and want Scripture that feels like cinema, not a lecture feed.

## Platform
- Google Play (Android) only for now
- App Store: not available yet
- Site language: English only

## Pricing (USD)
- Monthly: $4.99 — cancel anytime
- Annual: $49.99 — best value (~2 months free)

## Benefits sold
Unlimited stories · Ask Pastor Eli · Watch offline · Personalized journey

## Brand
Tagline: **Watch. Pause. Ask.**  
Palette: brand navy `#04142E` / `#0A1C3A`, panels `#0E2444`, metallic gold `#D3A16E` / `#F1C18E`, ivory `#F7F4EF`, muted `#9199A6`.

## Legal pages (for Google Play)
- `privacy.html` — Privacy Policy (required URL in Play Console + in-app)
- `terms.html` — Terms of Use (subscriptions, AI disclaimer)
- `delete-account.html` — account deletion web resource (required if app allows account creation)
- App config: `LEGAL_URLS` in `F:\AppBible\app\src\config.ts` (`SITE_BASE_URL` → `https://bible-story-now.vercel.app` until custom domain)

## Waitlist (current)
- Site CTA → `#waitlist` form (email) → Supabase table `bsn_waitlist` on project `ferramentas` (`hrpmoshviubjrudawuuk`)
- RLS: anon/authenticated **INSERT only**; email unique
- Privacy Policy covers waitlist emails

## Open items
- Official Google Play URL (swap waitlist CTAs when live)
- Contact inbox: `biblestorynowapp@gmail.com` (Privacy / Terms / Delete / in-app support / waitlist removal)
- Operator on legal pages: Fernando Parmezani dos Reis · Governing law: Brazil
- Custom domain → update `SITE_BASE_URL` + Play Console URLs to match
- Dedicated Supabase project when free-tier slot available (or Pro)
