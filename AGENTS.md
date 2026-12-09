## Site requirements

- Use Astro, semantic HTML, CSS, and TypeScript. Keep the site statically generated and compatible with GitHub Pages.
- Use native browser features and keep framework dependencies limited to Astro. Do not configure deployment until requested.
- Write all public site content in English. Use verified academic information and label provisional copy and assets clearly.
- Keep the visual design academic and minimal with a centered column around 900 px wide, a white background, dark text, blue links, and readable typography. Keep the layout usable on desktop and mobile.

## Visual design

- Use a single centered column with a 900 px maximum width and 24 px side gutters on mobile. Use a white background (`#ffffff`), main text `#333333`, secondary text `#666666`, and links `#245a91`. Set body text in Arial, Helvetica, sans-serif at 16 px with a 1.6 line height.
- Keep navigation in the column with a fine gray rule underneath. Place the 16 px site name on the left and the About, Publications, Projects, and Teaching anchors on the right. Let the navigation wrap on narrow screens and keep it in normal document flow.
- Set the profile name at 32 px and weight 600. Place the academic title, biography and professional text links beside a 200 px portrait. Allow the portrait to move above the biography on mobile. Label destinations pending until real addresses are available.
- Use section headings at 22 px and weight 600 in `#222222`, with a 1 px `#dddddd` bottom rule, 8 px bottom padding, about 16 px before the content, and about 32 px between sections. Separate research interests with middle dots.
- Stack publications and projects vertically in shared rows with 160 × 105 px thumbnails, a 20 px horizontal gap, and about 24 px between entries. Use blue 16 px semibold entry titles, 14 px publication metadata, and plain text links. Allow media to shrink or stack above the text on narrower screens. Support images, including GIFs, and native video in the shared thumbnail component.
- Keep sections and entries free of decorative cards, colored panels, gradients, shadows, oversized buttons, and pronounced rounding. Avoid horizontal overflow and keep graphic variables and shared rules in `src/styles/global.css`.

## Architecture

- Compose the homepage in `src/pages/index.astro`. Keep the shared document shell in `src/layouts/` and reusable Astro components in `src/components/`.
- Store editable content in `src/data/`. Keep publications and research projects in their own typed modules and render their entries from data at build time.
- Keep the visual rules in `src/styles/`.
- Add future interactions through progressive enhancement. Use native `<dialog>` and `<video>` elements where appropriate, keep interactive TypeScript local to the relevant component, and respect reduced-motion preferences when adding animations.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Run `npm run build` to verify the static production build.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
