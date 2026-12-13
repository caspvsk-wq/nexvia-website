# NEXVIA website

The website for **Nexvia Advisory**, Chartered Accountants & Advisors
(Hyderabad and Rajahmundry). *Easing compliances, empowering entrepreneurs.*

It is a plain HTML and CSS site. There is no build step and nothing to install:
every page is a normal `.html` file you can open in a browser.

## What is where

| File | What it is |
| --- | --- |
| `index.html` | Home page |
| `services.html` | Services page (opens at `/services`) |
| `about.html` | About and team page (`/about`) |
| `insights.html` | Insights / articles page (`/insights`) |
| `contact.html` | Contact page with the enquiry form (`/contact`) |
| `404.html` | Shown when someone opens a page that does not exist |
| `assets/css/styles.css` | All the colours, fonts and layout |
| `assets/js/main.js` | The mobile menu and the contact form |
| `favicon.svg` | The small logo shown in the browser tab |
| `vercel.json` | Tells Vercel to serve `/services` instead of `/services.html` |

## Making small changes

- **Change some wording:** open the page's `.html` file, find the sentence, edit it, save.
- **Change a colour:** open `assets/css/styles.css`. The colours are at the top,
  each with a comment saying what it is used for.
- **Change the menu or footer:** these are repeated at the top and bottom of every
  `.html` file, so make the same change in each one.
- **Phone or email:** search all files for `81798 72132` or `caspvsk@gmail.com`.
  They also appear in `assets/js/main.js` (in the form's error messages).

To preview on your own computer, double-click `index.html`. Links between pages
work best on the live site or with a small local server
(for example `npx serve .` from this folder).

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
2. Open `contact.html`, find `YOUR_WEB3FORMS_ACCESS_KEY` and replace it with that code.
3. Save, commit and merge. Send yourself a test message from the live site.

The key is safe to keep in the page; Web3Forms designed it to be public.
(Formspree is a similar alternative if you prefer it.)

## ICAI note

The copy is written to follow ICAI's advertising guidelines: no testimonials,
superlatives, guarantees, fee offers, client counts or comparisons with other firms.
Please keep to this when adding text, and check ICAI's current guidelines on
websites of members and firms before launch.
