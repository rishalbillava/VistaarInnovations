# Vistaar Innovations — website

The marketing site for **Vistaar Innovations**. *Ideas · Solutions · A Brighter Tomorrow.*

A single-page static site. No build step, no dependencies, no framework — one `index.html`
you can open in a browser or drop on any host.

---

## Run it locally

Open `index.html` in a browser. That's it.

If you'd rather serve it over HTTP (so paths behave exactly as they will in production):

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

---

## Deploy to GitHub Pages

1. Push this repo to GitHub (see below if it isn't there yet).
2. On GitHub: **Settings → Pages**.
3. Under *Build and deployment*, set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`. Save.
4. Wait about a minute. The site appears at
   `https://<your-username>.github.io/vistaar-website/`.

### Using vistaarinnovations.com instead

1. Create a file named `CNAME` in this folder containing one line:
   `vistaarinnovations.com`
2. At your domain registrar, add these DNS records:

   | Type  | Name  | Value                                              |
   |-------|-------|----------------------------------------------------|
   | A     | `@`   | `185.199.108.153`                                  |
   | A     | `@`   | `185.199.109.153`                                  |
   | A     | `@`   | `185.199.110.153`                                  |
   | A     | `@`   | `185.199.111.153`                                  |
   | CNAME | `www` | `<your-username>.github.io`                        |

3. Back in **Settings → Pages**, enter the domain under *Custom domain*
   and tick **Enforce HTTPS** once the certificate is issued.

DNS can take up to a few hours to propagate.

---

## Structure

```
index.html     the entire site — markup, styles and one small script
public/brand/  Vistaar logo, browser icon and studio badge
```

Everything lives in `index.html` on purpose: at this size a build pipeline costs more
than it saves, and anyone can edit the site with a text editor.

**Sections:** hero · services · process · approach · contact

---

## Editing the common things

All colour and spacing is driven by CSS custom properties in the `:root` block near the
top of the `<style>` tag. Change a value there and it updates everywhere.

| What | Where |
|---|---|
| Brand colours | `--accent`, `--accent-2`, `--accent-3`, `--grad` in `:root` |
| Dark theme colours | the `@media (prefers-color-scheme:dark)` and `[data-theme="dark"]` blocks |
| Phone number | search `9035141548` — appears in `tel:`, two `wa.me/` links, and the JSON-LD |
| Email address | search `info@vistaarinnovations.com` |
| Services | the two `<ul class="svc-list">` lists |
| Process stages | the `<div class="flow">` block |

The site supports light and dark mode automatically, following the visitor's system setting.

---

## Still to fill in

- [ ] **Social links** — the Instagram, LinkedIn and YouTube icons in the contact section
      currently point at `#`. Replace with real profile URLs.
- [ ] **`og-image.png`** — a 1200×630 image for link previews (WhatsApp, LinkedIn).
      Add the file, then add `<meta property="og:image" content="og-image.png">` to the `<head>`.
- [ ] **Business address** — not currently on the page. Worth adding for local SEO,
      along with `"address"` in the JSON-LD block.
- [ ] **Enquiry form** — the contact buttons open the visitor's email app or WhatsApp.
      A form that captures submissions directly would convert better.

---

## Contact

**Vistaar Innovations**
📞 [9035141548](tel:+919035141548) · 💬 [WhatsApp](https://wa.me/919035141548)
✉️ [info@vistaarinnovations.com](mailto:info@vistaarinnovations.com)

---

© Vistaar Innovations. All rights reserved.
