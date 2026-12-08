# RMaddock Electric website

Marketing site for RMaddock Electric (Morden, Manitoba).

- Live site: deployed on Vercel from this repo (every push to `main` redeploys).
- Built site: `site-kit/dist/rmaddock/` (static HTML, served as-is by Vercel).
- Source: copy and settings in `site-kit/site.config.mjs`, page template in `site-kit/templates/electric.mjs`, photos and logo in `site-kit/work/rmaddock/`.
- Research notes: `research/google-reviews.md`.

## Making changes

```bash
cd site-kit
./build.sh        # rebuilds dist/rmaddock from the config + template
```

Then commit and push; Vercel publishes automatically.
