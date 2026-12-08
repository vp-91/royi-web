# Product direction

## Financing: advances, and the idea of loans against catalog and payment history

Status: open. Royalty advances (the current preview) remain a valid model. On Dec 7, 2026 a second idea came up: lend
money backed by:

1. **The catalog**: the works a creative owns or co-owns and the royalties they generate (society distributions,
   distributor payouts, splits received through Royi).
2. **The payment history on Royi**: verified payments received for work, repeat clients, regularity, territories.

Why it matters:
- An advance buys a share of future royalties; a loan is repaid and the creative keeps 100% of their rights.
- Nobody lends against this data today, because nobody holds it complete and verified. Royi does, as the place where
  creatives get paid and collect.

What this means for the product now:
- Every collection must be tagged: society (SGAE, ASCAP, The MLC, SoundExchange…), right (performance, mechanical,
  digital performance, performer rights), territory and usage period. See `src/domain/societies.ts`.
- Metrics show income by society and right, the wait between period end and payment, and verified work payments.
- Statements export cleanly for an accountant (`src/domain/statement.ts`, StatementExport).
- Keep copy neutral between the two until one is chosen.


## Royi as your advisor (vision, Dec 8, 2026)

Your own Royi (the one on Home, and the agent on other people's profiles) grows into the creative's "lawyer" and
financial advisor. It is the same character throughout: it talks to you, reminds you, and checks your money for you.

What it would do:
- **Contracts and splits**: read an agreement or a split sheet and point out what is unusual or missing (no term, no
  audit right, splits that don't add up to 100%, a credit that doesn't match the registration).
- **Rights**: check that every work is registered with the right societies, in every territory it earns in, with the
  same splits.
- **Collections**: compare what each society and distributor paid with what the splits and registrations say should
  have arrived. Flag late, short or missing distributions and draft the claim.
- **Money**: explain your income in plain words, warn about cash gaps, and suggest an advance or (if built) a loan
  only when it makes sense.

What this means for the product now:
- Keep the inputs structured: splits, registrations (society, territory, share), contracts (parties, term, shares),
  distributions (society, right, territory, period). The checks are only as good as this data.
- Royi points things out and explains; it does not give binding legal or financial advice. Anything it flags links to
  the evidence (the statement line, the split, the clause), and serious issues suggest talking to a professional.
- The voice is the mascot's: short, friendly, concrete ("SGAE paid Q2 for Brisa in Spain but not in Mexico").


## Royi's world (preview, Dec 8, 2026)

Tapping your Royi opens its world: a floating pixel island (day or night with the app theme) where Royi lives, with the
advisor around it. Only in the default look; Essential or animations off show the plain version (RoyiGlass).

- **The world grows with your level.** New: a bare island. Active: grass, flowers, the waterfall. Pro: islets appear
  around it (the tree, the cottage). Icon: the city and the night glow. Each level unlocks pieces you can place or hide,
  like the wardrobe does for clothes. Nothing is for sale: you earn it by paying and getting paid on Royi.
- **Profiles are islands.** Opening someone's profile visits their Royi's island, their agent ("Ask Royi"). Islands come
  as a set per discipline (music, photo, film, design…) personalised with the person's Royi, colours and highlights;
  no hand-made world per user.
- Art is generated in layers (sky plate, island cut-out, water mask) so the island can float on its own and water can
  run only where it is painted. Originals live in the Magnific project; the app uses compressed copies in
  `public/royi-world/`.
