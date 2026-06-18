# Clay Fitness

Marketing and client-intake site for Clay Fitness personal training.

## What's here

- **`index.html`** — the full single-page site (hero, philosophy, packages, 3-month
  custom program, multi-step application form, testimonials, and booking CTA). This is
  what visitors see.
- **`netlify.toml`** — Netlify configuration. The site is published as static files from
  the repository root.

## Booking & contact

- **Text to book:** (702) 906-5769 — one tap opens the visitor's messaging app with a
  pre-filled booking message addressed to this number.
- **Call:** (702) 906-5769
- **Email:** claymatias01@gmail.com

All three appear in the page's call-to-action and footer; the application confirmation
screen offers text, call, and email.

## Application form

The 3-month program application is a [Netlify Form](https://docs.netlify.com/forms/setup/)
named `application`. Submissions are captured in the Netlify dashboard under
**Forms**, with the applicant's email set as the reply-to address.

To receive an email every time someone applies, open the Netlify dashboard →
**Project configuration → Notifications → Form submission notifications**, add an
**email notification** for the `application` form, and point it at
claymatias01@gmail.com. (Direct email and phone booking already work without this.)

## Local development

```bash
netlify dev --port 8889
```

Then open http://localhost:8889. Note: Netlify's form processing runs at the edge on
deploy, so form submissions are only fully exercised on a real Netlify deploy, not the
local static server.
