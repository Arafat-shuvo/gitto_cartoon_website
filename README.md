# PanelWorld — Global Comics Library

A responsive, static comics discovery website featuring **30 destinations** for comics, manga, manhwa, webtoons, cartoon strips, graphic novels and historical comic archives from around the world.

## Features

- 30 curated reading destinations across multiple countries and regions.
- Search by title, country, genre or description.
- Category filters: classic archives, webcomics, manga/manhwa, publishers and European comics.
- Embedded reader panel with an official-site fallback.
- Responsive layout for desktop, tablet and mobile.
- No framework, build step, database, API key or backend required.

## Run locally

Open `index.html` in a browser, or start a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy with GitHub Pages

1. Open this repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**.
5. Save and wait for GitHub Pages to publish the site.

The expected site address is:

`https://arafat-shuvo.github.io/gitto_cartoon_website/`

## Reading and copyright

PanelWorld is a discovery directory, not a comic piracy or re-hosting service. It links to publishers, creators, archives and official reading platforms. Free access may mean public-domain material, selected free chapters, previews, ad-supported episodes, library lending or creator-defined pricing. Availability, region restrictions and access rules are controlled by each destination.

The **Read here** feature attempts to display the destination inside an iframe. Some websites deliberately block embedding using browser security headers or their terms of service. When that happens, use **Open official site** or **Visit website** to read directly on the publisher's own platform. PanelWorld does not bypass those restrictions.

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages

## License

The website code is provided under the MIT License. Names, logos, characters and comic content remain the property of their respective owners.

### Check the destination directory

After editing the destination array in `app.js`, run this from the repository
root with Node.js 20 or later:

```sh
node scripts/check-destinations.cjs
```

The check compares categories with the filters in `index.html` and expects
hexadecimal CSS colors. Invalid records produce a list of errors and exit
code 1.

Run the standalone validator tests after editing the checker:

```sh
node --test scripts/check-destinations.test.cjs
```
