# Kit Setup — First $100 From Home Starter Kit

Use these exact settings for the Kit form behind this landing page.

## Form

- **Form name:** DSG — First $100 From Home Starter Kit
- **Type:** Inline form
- **Fields:** First name (required) + Email address (required)
- **Button text:** Send my free starter kit
- **Tag for new subscribers:** `lead-magnet-first-100` (add through the form settings or an automation, if available on the plan)

## Incentive email (delivers the PDF)

- **Subject:** Your First $100 From Home Starter Kit is inside
- **Button text:** Download my starter kit
- **Delivery:** Direct file download — upload `first-100-from-home-starter-kit.pdf`
- **Body:**

> Hi {{ subscriber.first_name | default: "friend" }},
>
> Look — you do not need 20 ideas. You need one path and a first week you can finish.
>
> Your free **First $100 From Home Starter Kit** is ready. Click the button below to download your 3 printable pages:
>
> 1. Pick one path for 90 days
> 2. Follow your first 7 days, one small action at a time
> 3. Track every $5 win on your way to $100
>
> Start with page 1 today. Circle one path, then take Day 1.
>
> No sweat if your first $100 takes time — mine took 3 months with affiliate marketing. Keep going, track the small wins, and let them add up.
>
> Your future self is thanking you.
>
> — Olivia
> DollarSmartGuides

Keep Kit's confirmation/download link or button in the email. That link confirms the subscriber and delivers the PDF.

## Connect this page

1. In Kit, open **Grow > Landing Pages & Forms** and open the form above.
2. Click **Embed**, choose **HTML**, and copy the form `action` value. It looks like `https://app.kit.com/forms/1234567/subscriptions`.
3. Paste that URL into `kitFormAction` in `config.js`.
4. Publish the page, sign up with a test email, confirm the incentive email arrives, and check the PDF downloads.
5. Confirm the test subscriber appears in Kit with the first name saved.

Never put a Kit API key in this public repository. The form action URL is public by design; an API key is not.
