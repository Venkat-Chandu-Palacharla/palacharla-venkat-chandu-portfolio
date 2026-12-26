# Palacharla Venkat Chandu — Portfolio

A responsive personal portfolio built with React, TypeScript and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Netlify

1. Push this project to a GitHub repository.
2. In Netlify, choose **Add new project → Import an existing project**.
3. Connect GitHub and select this portfolio repository.
4. Set build command to `npm run build`.
5. Set publish directory to `dist`.
6. Deploy.

Netlify build settings are also documented at https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/.

## Update later

- Replace the LinkedIn placeholder URL in `src/App.tsx` with your exact profile URL.
- Replace `public/resume.pdf` with a newer resume when needed. It downloads as `Palacharla_Venkat_Chandu_Resume.pdf`.
- Add live demo URLs to the relevant project objects in `src/App.tsx` when those projects are deployed.

Project GitHub links and the Gene Insight Engine live demo are already configured.

## Resume

The resume is stored at `public/resume.pdf`. It is linked from the Hero and About sections.

To update it, replace that file with the same name. Do not commit a fake or unrelated PDF.

## Contact form setup

The form uses EmailJS and sends to `chandupalacharla4@gmail.com`.

1. Create an account at https://www.emailjs.com/.
2. Add an Email Service and connect your Gmail account.
3. Create an email template containing `{{from_name}}`, `{{reply_to}}`, `{{subject}}`, `{{message}}`, and optionally `{{to_email}}`.
4. Copy `.env.example` to `.env.local`.
5. Add your EmailJS Service ID, Template ID, and Public Key to `.env.local`:

```bash
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Restart `npm run dev` after changing environment variables.

For Netlify, add the same three variables under **Site configuration → Environment variables**. EmailJS Public Keys are identifiers used by the browser SDK; do not add private service credentials or secret API keys to frontend environment variables.
