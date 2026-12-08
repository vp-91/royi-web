# Charge field variants (send: hold, then swipe up)

Kept so none is lost. To restore one, copy its two files over `src/features/send/ChargeFire.tsx` and
`src/features/send/send.module.css`.

- **v1-original**: the first version. CRT scanline grid, pixel equalizer + "Swipe up to fire" label with the % on the
  right, sparkles, coin with exhaust. Victor asked to keep it.
- **v2-rails**: blurred field above, status pill (ring + %), two thin perspective rails and a dashed runway. Not liked.
- **v3-arcade**: arcade racing road in perspective (asphalt, red/white kerbs, centre dashes) on a
  synthwave grid floor, scrolling faster as the charge fills.
- **v4-grid**: synthwave floor and pixel sun, no road (field="grid").
- **v5-warp**: hyperspace stars over a fully blurred sheet (field="warp").
- **v6-classic** (current): the first layout, the sheet stays readable (name and amount), hyperspace stars in the lane,
  status pill instead of the sound bars and label (field="classic").
- **v7-classicUp**: like v6 with the streaks shooting straight up (field="classicUp").
