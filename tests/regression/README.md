# Browser regression checks

Plain Node scripts that drive Chromium through Playwright against a built preview. They are not part of `npm run build`.

```
npm run build && npx vite preview --port 4173   # in one terminal
node tests/regression/marker-collisions.cjs      # marker: 201 states, 1% steps both ways, zero intersections, roll containment
node tests/regression/research-navigation.cjs    # Research link: desktop + mobile menu, repeat, reload, back/forward, deep link, Studio return
```

Both need `playwright` with a Chromium build available (`npm i -D playwright` locally if it is not installed). Set `BASE_URL` to test another host. Each exits non-zero on failure.
node tests/regression/five-layers.cjs            # Five layers: header link, plate stepper, deep link + reload, history, story tabs and sequencing, layer evidence filter, static fallbacks
