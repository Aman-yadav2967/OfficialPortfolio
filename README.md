# Aman V. Yadav — Portfolio

A React + Vite portfolio site with a Home, About, Skills, Projects, and
Contact page, client-side routing via `react-router-dom`, and a working
contact form powered by EmailJS.

## Getting started locally

```bash
npm install
npm run dev
```

## Contact form / EmailJS setup

The contact form (Contact page) uses [EmailJS](https://www.emailjs.com) to
send messages straight to your inbox without a backend server.

1. Create a free account at https://dashboard.emailjs.com
2. Under **Email Services**, connect the email account you want to receive
   messages at, and copy the **Service ID**.
3. Under **Email Templates**, create a template with variables that match
   the form fields: `{{name}}`, `{{email}}`, `{{message}}`, and
   `{{reply_to}}`. Copy the **Template ID**.
   - **Important:** in the template's "To email" field, put your own email
     address (not a variable). That's what makes messages land in *your*
     inbox — the form itself never sends a "to" address.
   - Optionally set the template's "Reply To" field to `{{reply_to}}` so
     you can hit Reply and answer the visitor directly.
4. Under **Account → General**, copy your **Public Key**.
5. Copy `.env.example` to `.env` and paste in your three values:

   ```bash
   cp .env.example .env
   ```

6. Restart `npm run dev`. Submit the form — you should receive an email.

If you don't set a `.env` file, the form falls back to the IDs already in
the code, but setting your own is safer and lets you change them later
without touching source code.

## Deploying to Vercel

1. Push this project to a GitHub/GitLab/Bitbucket repo.
2. In Vercel, "Add New Project" → import the repo. Vercel auto-detects
   Vite (build command `vite build`, output directory `dist`).
3. Before the first deploy (or in Project Settings → Environment
   Variables afterwards), add:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
4. Deploy. The included `vercel.json` rewrites all routes to `index.html`
   so client-side routes like `/about` or `/projects` work correctly on
   refresh and direct links (without it, Vercel returns a 404 for any
   route other than `/`).
5. In your EmailJS dashboard, under **Account → Security**, make sure
   your Vercel domain (e.g. `your-project.vercel.app`, and your custom
   domain if you add one) is allowed if you have origin restrictions
   turned on — otherwise EmailJS will silently block requests from a
   domain it doesn't recognize.

## Tech stack

- React 19 + Vite
- react-router-dom (client-side routing)
- @emailjs/browser (contact form emails)
