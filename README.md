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
- `config.js` — connect the email provider here
- `script.js` — form validation and submission
- `thank-you.html` — page visitors see after a successful signup

No build step or framework is required. Open `index.html` in a browser to preview it.

## Before publishing: connect email collection

The form is intentionally in **preview mode** until a real email provider is connected. It will not pretend to collect an address.

To connect it:

1. Create the form or landing-page opt-in in your email provider, such as Kit, MailerLite, or Systeme.io.
2. Copy that provider's form endpoint URL.
3. Open `config.js` and paste the endpoint into `formEndpoint`.
4. Set the provider's welcome email to deliver the **First $100 From Home Starter Kit PDF**.
5. Test the live form with your own email address and confirm the PDF arrives.

If your provider gives you a full HTML embed code instead of an endpoint, replace the `<form class="lead-form">` block in `index.html` with that embed code and style it to match.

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
