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
