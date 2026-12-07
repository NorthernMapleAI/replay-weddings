# Replay Weddings

A static wedding photography and filmmaking site. The production build uses Node.js 20 or later and has no package dependencies.

## Build and preview

From the repository root:

```sh
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8080/`. The production output directory is **`dist/`**, with **`index.html`** at its root. Hosting requires a static HTML site. There is no runtime start command or environment configuration.

## Deploy from GitHub to Hostinger

Keep the source in your main branch and publish the contents of `dist/` at the root of a dedicated GitHub branch named `hostinger`. Hostinger's HTML Git integration deploys the branch files as-is. Build locally before each release.

### First release

1. Push the source repository to GitHub and run `npm run build` from the source checkout.
2. Use a separate, disposable clone to create the deployment branch. Set the first two paths and URLs to your own values. This assumes the GitHub repository already has your source branch and the `hostinger` branch is new.

   ```sh
   replay_output="$(pwd)/dist"
   replay_remote="https://github.com/YOUR-ACCOUNT/YOUR-REPOSITORY.git"
   replay_release="$(mktemp -d)"
   git clone "$replay_remote" "$replay_release"
   git -C "$replay_release" switch --orphan hostinger
   rsync -a "$replay_output/" "$replay_release/"
   git -C "$replay_release" add -A
   git -C "$replay_release" commit -m "Publish Replay Weddings static build"
   git -C "$replay_release" push -u origin hostinger
   ```

3. In Hostinger hPanel, open **Websites → Manage site → Advanced → Git** for your custom HTML site. Connect GitHub, authorize the repository, choose the `hostinger` branch, set the deployment root to `public_html`, and click **Deploy**. Ensure existing content in the destination is backed up if you are replacing a site. [Hostinger Git deployment guide](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/)
4. Open the live HTTPS domain and check the homepage, mobile menu, package selection, direct contact links, and draft handoff. The canonical URL and social metadata assume `https://replayweddings.com/`. If the production domain differs, update `business.url` before building. Keep the trailing slash.

### Subsequent releases

Build from the source checkout. Freshly clone the `hostinger` branch into a new temporary directory with `git clone --branch hostinger`. Copy the built files into that deployment checkout with `rsync -a --delete --exclude='.git/' "$replay_output/" "$replay_release/"`. Use the path of the fresh clone for `replay_release` and review its Git diff before committing and pushing to `hostinger`. The delete flag removes obsolete built files from the dedicated deployment checkout. With Hostinger auto-deployment enabled, that push publishes the update. For manual releases, turn off auto-deployment in hPanel and use **Redeploy** there after pushing.

For an upload-based release, upload the contents of `dist/` directly into the site's `public_html` directory.

## Update the site

- Edit `src/content.mjs` for package names, prices, inclusions, the contact details, service areas, founder story, image references and alt text, or FAQ. Keep package IDs unique. The package buttons and inquiry choices share those IDs. Edit the page structure and remaining copy in `build.mjs`.
- To replace an image, export WebP variants at 480, 960, and 1440 pixels wide into `src/assets/`. Use the existing basename, or update the corresponding image entry in `src/content.mjs`. The hero also has two portrait-oriented crops, `hero-mobile-480.webp` and `hero-mobile-960.webp`. Replace `social.jpg` with a 1200 × 630 JPEG when changing the hero. Inspect the new crops at phone, tablet, and desktop widths.
- Keep the illustration credit accurate as generated images are replaced. The current images were created using built-in ImageGen as original editorial illustrations. The prompt set called for warm, cohesive film grading, natural proportions, candid expressions, landscape framing, and images free of typography or watermarks.
  - Hero — an evening reception with the couple spinning on the right under amber chandeliers and darker space on the left.
  - The Classic — a bright ceremony with a quiet exchange in soft window light, airy ivory, greens, and fine grain.
  - The After Hours — a crowded dance floor with a centred couple in motion, direct flash, and muted magenta and amber lights.
  - The Full Production — a wide environmental wedding portrait at limestone arches with greenery and soft afternoon light.
  - Just Flicks — a candid close portrait of a bride laughing into her partner's shoulder by a window.
  - About — a professional cinema camera and lens on a walnut table in warm side light.
- For future gallery or regional pages, add generated paths and their sitemap entries in `build.mjs` once those pages have real content.

## Inquiries

The composer opens a prefilled draft addressed to `mindi@replayweddings.com`. Visitors send it from their email app. They can also copy the prepared message or select its text if clipboard access is unavailable. Without JavaScript, the direct email and phone links remain available. The site has no submission endpoint and stores no inquiry data.
