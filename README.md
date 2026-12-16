# MRxAlc0h0lic — Personal Portfolio

Portfolio site of **Youssif Ahmed Ali Zayed** (يوسف أحمد علي زايد), known online as **MRxAlc0h0lic** (Joe / جو).

Business Technology undergraduate | Cybersecurity & CTF Competitor | Embedded Systems & Full-Stack Developer. Based in Cairo / 6th of October City, Egypt.

🌐 **Live Site:** https://mrxalc0h0lic.github.io/
🐙 **GitHub:** https://github.com/MRxAlc0h0lic

---

## Stack

| Layer | Technology |
|:------|:-----------|
| Framework | [Astro](https://astro.build) |
| Styling | [Tailwind CSS](https://tailwindcss.com) |
| Components | [Svelte](https://svelte.dev) |
| Code blocks | [Expressive Code](https://expressive-code.com/) |
| Search | [Pagefind](https://pagefind.app/) |
| Package manager | [pnpm](https://pnpm.io/) |

Built on the [Mizuki](https://github.com/matsuzaka-yuki/Mizuki) Astro theme (see `LICENSE` files).

## Development

```bash
pnpm install
pnpm dev        # local dev server
pnpm build      # production build into dist/
```

Deployment: pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

## Where things live

- `src/config.ts`: site identity, navbar, banner/wallpaper, profile, music player, analytics.
- `src/content/spec/about.md`: About / CV page.
- `src/data/projects.ts`: Projects page data.
- `public/assets/banner/`: wallpaper and banner images.
- `public/assets/music/`: local music player tracks.
