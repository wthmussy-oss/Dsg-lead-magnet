# DollarSmartGuides Lead Magnet Landing Page

A simple, mobile-friendly landing page for Olivia's free lead magnet:

**Your First $100 From Home Starter Kit**

The page follows the proven challenge-page structure — clear promise, benefit bullets, email form, what-you-get cards, honest fit section, guide story, FAQ, and a final call to action — with original DollarSmartGuides copy and Olivia's true proof:

- First income from home: **$150 from blogging**
- First affiliate income: **$100 in 3 months**
- Lead magnet: **3 printable pages**

It does not promise fast or guaranteed income.

## Files

- `index.html` — the landing page
- `styles.css` — all page styling
- `config.js` — connect the Kit form here
- `script.js` — form validation and submission to Kit
- `kit-setup.md` — exact Kit form name, incentive email copy, and connection steps
- `thank-you.html` — thank-you page for Kit's after-signup redirect

No build step or framework is required. Open `index.html` in a browser to preview it.

## Before publishing: connect Kit

Olivia uses **Kit** for email. The form is intentionally in **preview mode** until her real Kit form is connected. It will not pretend to collect an address.

Follow `kit-setup.md` for the exact form name and incentive email copy. In short:

1. In Kit, create an inline form named **DSG — First $100 From Home Starter Kit** with required first name and email fields.
2. Set its incentive email to deliver the **First $100 From Home Starter Kit PDF** as a direct file download.
3. Open the form's **Embed > HTML** code and copy the form `action` URL (`https://app.kit.com/forms/.../subscriptions`).
4. Paste that URL into `kitFormAction` in `config.js`. The page already sends Kit's field names: `email_address` and `fields[first_name]`.
5. Test the live form with your own email address, confirm the incentive email arrives, and check the PDF downloads.

Never put a Kit API key in this public repository. The form action URL is public by design; an API key is not.

## Publish with GitHub Pages

1. In this GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder.
4. Save, wait for GitHub to publish, then open the Pages URL it shows.
5. Test the page on a phone and submit a test signup before sharing the link.

For a branded address later, point a subdomain such as `free.dollarsmartguides.com` to GitHub Pages in the repository's Pages settings and your DNS provider.

## Editing the offer

- Headline and bullets: `index.html`, hero section
- Kit contents: `index.html`, "Three pages. One clear start." section
- Olivia's story and proof: `index.html`, "About your guide" section
- Colours: the variables at the top of `styles.css`
