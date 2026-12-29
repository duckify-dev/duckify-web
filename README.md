# Duckify website

One page about Duckify with downloads. React, Tailwind CSS and Vite.

```sh
npm install
npm run dev      # local preview
npm run build    # finished site in dist/
```

- `src/components`: one file per section of the page.
- `src/useRelease.ts`: the download links. They follow the newest GitHub release (a prerelease doesn't count until it is marked as Latest). The Spotify API key note and guide show from version 0.12.0 on, and Windows ARM64 gets its button once a release has a file that ends in `-windows-arm64-setup.exe`.
- `public/assets`: the icon from the app and the screenshots. The screenshots show the app's demo mode with made-up songs and drawn covers, so no real album art is published.
- `privacy.html` and `terms.html`: plain pages with the same styles. Spotify requires both before an install, so keep them true when the app changes.
- `src/components/Why.tsx`: the memory and processor numbers, with the date, the computer and the versions they were measured on.
- The site's address, https://duckify.dev, is in the `<head>` of the three HTML files.
- `.github/workflows/pages.yml`: puts the site online. It runs only when started by hand.
