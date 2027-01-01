# Ilseven Studio

The website of Ilseven Studio. React, TypeScript, Vite and Tailwind CSS, in English and Turkish. It builds to plain static files, so it runs on Cloudflare Pages' free plan with no server, database or paid service.

## Set up

You need [Node.js](https://nodejs.org) 22.18 or newer.

```sh
npm install
npm run dev
```

Open the address it prints. Changes appear as you save.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site on your computer |
| `npm run build` | Checks the code and builds the finished site into `dist` |
| `npm run preview` | Shows the built site |
| `npm run images` | Optimises everything in `assets/originals` |
| `npm run check:launch` | Lists the details you still need to fill in |
| `npm run lint` | Checks code style and accessibility rules |

## Fill in your details

Everything about the business is in **`src/config/site.config.ts`**: contact details, social links, domain, packages, prices and portfolio.

Anything set to `null` is hidden on the site. For example, this turns on the WhatsApp button, the footer link and the contact page link:

```ts
contact: {
  email: 'hello@yourdomain.com',
  whatsapp: '905XXXXXXXXX', // country code first, digits only
  phone: null,
},
```

Run `npm run check:launch` to see what is left. Do not launch until at least WhatsApp or email is set, because without them customers can only copy their enquiry.

The repository is public, so only add contact details you are happy to publish.

### Prices

Change `price` in the `packages` list. If you do, also update the prices in the search description: `seo.packages` in `src/i18n/en.ts` and `src/i18n/tr.ts`.

### Words

Page text is in `src/i18n/en.ts` and `src/i18n/tr.ts`. The two files have the same shape, and the build fails if a translation is missing.

## Add images

1. Put the original in `assets/originals`, at least 1600 pixels wide, with a simple name such as `beach-wedding.jpg`.
2. Run `npm run images`. This makes AVIF and WebP files in several sizes.
3. Use the name without its extension in the configuration, such as `cover: 'beach-wedding'`.

To replace an image, save the new one over the old name and run the command again.

Your portrait works the same way: set `founderPortrait` to its name and it takes the place of the harbour photograph on the About page.

## Add or edit a project

Projects are in the `projects` list in `src/config/site.config.ts`.

- `kind: 'project'` is real work. `kind: 'concept'` is a self-initiated design, and the site labels it as one everywhere.
- `temporaryCover: true` adds the caption "Placeholder cover". Delete the line when you add a real image.
- `featured: true` shows it on the home page.
- `link` adds a link to the live project.
- `caseStudy` gives the project its own page. Copy the shape from the `avlu` entry. Without it, the card is not clickable.

Publish only what you are allowed to. Keep internship code, screenshots, names and data out of this repository.

## Deploy to Cloudflare Pages

1. In Cloudflare, go to **Workers & Pages**, create a **Pages** project and connect this GitHub repository.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Deploy. Every push to the main branch then updates the site, and other branches get preview addresses.

Cloudflare reads the Node version from `.nvmrc`.

When you have a domain, add it under **Custom domains** and set `url` in `site.config.ts`. That address is used for canonical links, the sitemap and sharing images. Until then the build uses your `pages.dev` address.

## How it is organised

```
assets/originals     Full-size images
public               Favicon, sharing images, optimised images
scripts              Image optimiser, static page builder, launch check
src/config           Business details, packages and portfolio
src/i18n             English and Turkish text
src/components       Shared parts: header, footer, form, project card
src/pages            One file per page
src/lib              Addresses, metadata, enquiry text
```

- **Languages.** English is at `/`, Turkish at `/tr`. A visitor's choice is remembered in their browser.
- **Static pages.** The build writes every page as HTML in both languages, with its own title, description and sharing data, plus `sitemap.xml`, `robots.txt` and security headers.
- **Enquiry form.** It prepares a message and opens the customer's own WhatsApp or email app. It never says a message was sent, because the site cannot know.
- **Motion.** Done in CSS, and switched off for people who ask their device for less motion.

If you add an outside service such as analytics or embedded video, allow its address in the `Content-Security-Policy` in `scripts/prerender.mjs`, and update the privacy text.

## Image and font licences

The satellite images contain modified Copernicus Sentinel data (2025). The camera lens, coffee, harbour and village street photographs are by other photographers under CC BY 2.0, which requires the credits shown on the "Privacy and credits" page. If you replace one, remove its entry from `imageCredits`.

Avlu and Masa are concept designs for imagined businesses. The covers for Voices Across Borders, Visitor Management System, Smart Crop Recommendation System and Cyprus on film are temporary artwork.

Type is set in [Mona Sans](https://github.com/github/mona-sans), SIL Open Font License 1.1.
