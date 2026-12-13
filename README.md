# NEXVIA website

The website for **Nexvia Advisory**, Chartered Accountants & Advisors
(Hyderabad and Rajahmundry). *Easing compliances, empowering entrepreneurs.*

It is a single-page website in one file, `index.html`, with the styles and
script inside it. There is no build step and nothing to install: double-click
`index.html` to open it in your browser.

## What is where

| File | What it is |
| --- | --- |
| `index.html` | The whole website: header, all sections, contact form and footer |
| `favicon.svg` | The small logo shown in the browser tab |
| `vercel.json` | Small settings file for Vercel |
| `robots.txt` | Tells search engines they may index the site |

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

## Turning on the contact form

The form is built and ready, but it does not send anything until it has a key.
Until then, visitors who press the button see your email and phone number instead.

We suggest [Web3Forms](https://web3forms.com): it is free for a small website,
needs no server, and emails each enquiry straight to your inbox.

1. Go to web3forms.com, enter the email address that should receive enquiries,
   and they email you an **access key** (a long code).
2. Open `index.html`, find `YOUR_WEB3FORMS_ACCESS_KEY` and replace it with that code.
3. Save, commit and merge. Send yourself a test message from the live site.

The key is safe to keep in the page; Web3Forms designed it to be public.
(Formspree is a similar alternative if you prefer it.)

## ICAI note

The copy is written to follow ICAI's advertising guidelines: no testimonials,
superlatives, guarantees, fee offers, client counts or comparisons with other firms.
Please keep to this when adding text, and check ICAI's current guidelines on
websites of members and firms before launch.
