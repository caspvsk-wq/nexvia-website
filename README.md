# NEXVIA website

The website for **Nexvia Advisory**, Chartered Accountants & Advisors
(Hyderabad and Rajahmundry). *Easing compliances, empowering entrepreneurs.*

The main page is one file, `index.html`, with the styles and script inside it.
The Insights articles are separate pages in the `insights` folder. There is no build step and nothing to install: double-click
`index.html` to open it in your browser.

## What is where

| File | What it is |
| --- | --- |
| `index.html` | The main page: header, all sections, contact form and footer |
| `insights/` | One page per article, plus `article.css` with the styles they share |
| `favicon.svg` | The small logo shown in the browser tab |
| `vercel.json` | Small settings file for Vercel |
| `robots.txt` | Tells search engines they may index the site |
| `sitemap.xml` | Tells search engines which pages to index |
| `og-image.jpg` | The preview picture shown when the link is shared on WhatsApp, LinkedIn and so on |

## Making small changes

Open `index.html` in any text editor (VS Code is a good free one) and search for
the words you want to change.

- **Headings and paragraphs** are written directly in the page.
- **Service cards, "Who we work with", the four steps, the team and the
  Insights cards** are listed near the bottom, inside `<script>`, one line each.
  Each block has a comment above it saying what it is. Change the text between
  the quote marks and keep the quotes and commas as they are.
- **Colours** are at the top, inside `<style>`, in the `:root` block.
- **Phone or email:** search for `81798 72132` or `caspvsk@gmail.com`.

## Insights articles

- **Editing:** open the article in `insights/` and change the words. Update the
  "Updated" date near the top, and `dateModified` and the date in the closing note.
- **Adding one:** copy an article file, change its text, title, description and
  addresses at the top, then add a line to the Insights list in `index.html` and
  a line to `sitemap.xml`.
- **Review them** when tax rates, due dates or company law change, and after each
  Budget. The facts were last checked on 31 December 2026.

## Putting it live on Vercel (free)

1. Sign up at [vercel.com](https://vercel.com) using **Continue with GitHub**.
2. Click **Add New… → Project**, pick the `nexvia-website` repository and click **Import**.
3. Leave every setting as it is (Framework preset: *Other*, no build command) and click **Deploy**.
4. In about a minute you get a free address like `nexvia-website.vercel.app`.

From then on, every change merged into the `main` branch on GitHub goes live
automatically. Pull requests get their own preview link, so you can look before merging.

### Your own domain (later)

Buy a domain (for example from GoDaddy, Hostinger or Namecheap), then in Vercel go to
**Project → Settings → Domains**, add it, and copy the DNS records Vercel shows you
into your domain provider's settings. Vercel adds the padlock (HTTPS) for free.

## Contact form

The form sends each enquiry to your inbox through [Web3Forms](https://web3forms.com).
The access key is in `index.html` (search for `access_key`). It is safe to keep
in the page; Web3Forms designed it to be public.

To send enquiries to a different email address, create a new key at
web3forms.com with that address and replace the old key.

## ICAI note

The copy is written to follow ICAI's advertising guidelines: no testimonials,
superlatives, guarantees, fee offers, client counts or comparisons with other firms.
Please keep to this when adding text, and check ICAI's current guidelines on
websites of members and firms before launch.
