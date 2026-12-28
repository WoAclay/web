# Clay Lifestyle Coaching

Marketing and client-intake site for Clay Lifestyle Coaching.

## What's here

- **`index.html`** — the full single-page site: hero, philosophy, packages, 3-month custom program, testimonials, and the multi-step application form.
- **`favicon.svg`** — site icon.
- **`netlify.toml`** — publishes the repository root as a static site.

## Contact

- Email: [claymatias01@gmail.com](mailto:claymatias01@gmail.com)
- Phone: [(702) 906-5769](sms:+17029065769)

## Application form

The 3-month program application posts to Netlify Forms (`application`). Submissions are stored in the Netlify dashboard under **Forms**.

To email each submission to **claymatias01@gmail.com**, turn on a form notification once in Netlify: **Project configuration → Notifications → Form submission notifications**.

If a submission cannot be sent, the page shows an error and a direct email fallback.

## Local preview

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. Netlify form processing only runs on a Netlify deploy; locally the page still validates the form and shows the email fallback if the POST is not accepted.
