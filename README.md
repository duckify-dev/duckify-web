# Duckify website

A page of full-screen slides about Duckify, a download page and two legal pages. React, Tailwind CSS and Vite.

```sh
npm install
npm run dev      # local preview
npm run build    # finished site in dist/
```

- `src/slides`: one file per slide. Their order is in `src/App.tsx`.
- `src/deck`: what moves the slides. `useDeck.ts` handles the wheel, swipes, keys and links such as `/#why`.
- `src/DownloadPage.tsx`: the download page. It offers the file for the visitor's system (`src/useSystem.ts`) and has a table of all of them (`src/downloads.ts`).
- `src/ThanksPage.tsx`: opens after a click on a file, starts the download and shows what to do next. Windows has no steps.
- `src/prerender.tsx`: `npm run build` writes the content of the React pages into their HTML, for search engines that don't run scripts. React then takes over what is there, so the first render must not depend on the browser.
- `src/useRelease.ts`: the download links. They follow the newest GitHub release (a prerelease doesn't count until it is marked as Latest). Windows ARM64 gets its button once a release has a file that ends in `-windows-arm64-setup.exe`. Linux needs both `-linux-x64.deb` and `-linux-x64.AppImage`.
- `src/slides/Memory.tsx`: the memory numbers, with the date, the computer and the versions they were measured on.
- `public/assets`: the icon from the app and the screenshots, each in four widths from 1280 to 3840 px (`src/pictures.ts`). The app drew them itself, in its demo mode with made-up songs and drawn covers, so no real album art is published. `looks` has the same screen in every palette, light and dark. `share.png` is the picture for links in chats and social networks.
- `public/favicon.svg`, `favicon.ico` and `apple-touch-icon.png`: the app's icon for browser tabs and home screens. The small one has three bars, so it stays clear at 16 px.
- `privacy.html` and `terms.html`: plain pages with the same styles. Spotify requires both before an install, so keep them true when the app changes.
- The site's address, https://duckify.dev, is in the `<head>` of the HTML files, in `public/robots.txt` and in `public/sitemap.xml`. A new page goes into the sitemap too.
- `.github/workflows/pages.yml`: puts the site online. It runs only when started by hand.

## License

Duckify  Copyright (C) 2026  Nikola Nedeljkovic

[GNU General Public License, version 3](LICENSE), like the app.
