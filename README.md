# prayag17.github.io

My portfolio. React + Vite + Tailwind v4, shadcn/ui (Base UI), Plus Jakarta Sans, and animated pieces from [React Bits](https://reactbits.dev).

## Develop

```bash
npm install
npm run dev
```

## Edit content

Everything the site says is in `src/data/site.ts`: projects, hackathons, the journey timeline, stats and contact links.

- **Photo:** drop an upper-body shot (about 4:5) at `public/photo.jpg` and set `profile.photo = "/photo.jpg"`.
- **Contact links:** fill in `email`, `linkedin` and `x` in `profile`; empty ones are hidden.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`/`master`.
In the repo settings, set **Pages → Source** to **GitHub Actions** once.

## Credits

- Signature logo: one continuous line drawn by hand as a centripetal Catmull-Rom spline (written as cubic Béziers) and animated with Motion.
- `src/components/reactbits/`: components from React Bits (MIT + Commons Clause).
