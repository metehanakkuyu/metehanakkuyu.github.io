# metehanakkuyu.github.io

Personal portfolio of **Metehan Akkuyu**, full-stack developer in Zele, Belgium.

Live: **https://metehanakkuyu.github.io** (Dutch) · **https://metehanakkuyu.github.io/en/** (English)

Designed and built from scratch, no template.

## Stack

- Next.js (App Router) with static export
- React and TypeScript, server components only: the page ships no client-side JavaScript of its own
- Plain CSS with custom properties, self-hosted fonts (Bricolage Grotesque, IBM Plex)
- Hand-drawn SVG figures for the case studies
- GitHub Actions builds, type-checks and deploys to GitHub Pages on every push to `main`

## Structure

```
app/(nl)/        Dutch site, served at /
app/(en)/en/     English site, served at /en/
components/      Page layout and SVG figures
lib/content.ts   All copy in both languages, in one typed dictionary
public/          Screenshots, portrait and CV downloads
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Contact

metehan.akkuyu@gmail.com · [LinkedIn](https://www.linkedin.com/in/metehan-akkuyu)
