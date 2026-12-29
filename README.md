# spinetics

**Try it:** https://www.peterkibet.co.ke/spinetics/

**153 cards · 153 CSS samples · 99 React samples**

Every card lists its samples and includes a prompt. The 54 cards without React offer CSS and a prompt. Some interactions also use JavaScript.

**Quick preview** — Click **Card Resize** to see a fixed-duration CSS curve overshoot as the card opens. Open **View code** to compare the CSS and React versions. Then try **Release** in the separate spring simulator. Lower damping and release again to see the ball bounce longer. The sliders affect only the simulator.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321/spinetics/
npm run build    # static output -> ./dist
npm run preview
```

## Structure

```
src/
  pages/index.astro      # page shell: <head>, fonts, CSS links, scripts
  content/body.html      # all markup (header, cards, physics, footer),
                         # imported raw so the embedded React snippets
                         # ({}, backticks, ${}) aren't parsed as Astro expressions
public/
  css/   base · hero · gallery · effects-a/b/c · closing
  js/    main.js          # code panel/tabs/copy + all live demo interactions
         physics-demo.js  # header oscilloscope + interactive spring simulator
```

## Editing effects

Markup lives in `src/content/body.html`. Each card is a `.card` block with a
`.card-stage` (live demo), `.card-foot` (title + View code), and a `.code-panel`
holding the CSS/React `<pre>` samples. Demo behaviour is wired by class name in
`public/js/main.js`; styling for each demo is in the matching `public/css/effects-*.css`.

Run `npm run check:cards` with Node alone to compare the totals above with the gallery and check each label, tab and sample.

Archivo, Inter and JetBrains Mono are loaded from Google Fonts, so a visit sends a request to Google.

Released under the [MIT licence](LICENSE).
