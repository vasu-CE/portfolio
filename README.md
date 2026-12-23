# Vasu Kamani's portfolio

The source for [vasuk.me](https://www.vasuk.me). React and Vite, prerendered to static HTML.

## Run it

```bash
npm install
npm run dev      # local development
npm test         # scoreboard and leaderboard logic
npm run build    # client build, server build, then prerender into dist/
npm run preview  # serve dist/
```





## Where things are

| To change | Edit |
| --- | --- |
| Projects, jobs, skills, links | `src/content.js` |
| Page structure, intro, education, leadership | `src/App.jsx` |
| Colours for light and dark | `src/index.css` |
| Layout and components | `src/App.css` |
| Pixel world: places, sky, kites, time of day | `src/site/world.js` |
| What Vasu says | `src/site/World.jsx` |
| Character pixels (then `npm run icons` for the favicon) | `src/site/sprites.js` |
| Smooth scroll, reveals, pixel transition | `src/site/motion.js` |
| Practice contest: teams, script, scoring | `src/site/contest.js` |
| Leaderboard comparison model | `src/site/leaderboard.js` |
| Title, description, sharing tags | `index.html` |
| Resume | `resume_vasu.pdf` |

The background is one small canvas scaled up by a whole number. Scrolling moves its camera, and the theme switch runs its clock between night and morning. GSAP loads separately, only when motion is on; with motion off (the header button, or the reduced-motion setting) the page scrolls normally and the world stands still.

The practice scoreboard keeps a list of submissions and derives cells, scores and ranks from it. Its teams are made up. The leaderboard comparison is a simplified model, not production data.

`public/og.png` is the 1200×630 image shown when the site is shared. Replace it if the hero changes. `public/apple-touch-icon.png` is the favicon at 180×180.
