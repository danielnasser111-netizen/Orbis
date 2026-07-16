# Orbis / Art

A release-ready moving-image art project built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Netlify

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. In Netlify, choose **Add new project** and import that repository.
3. Netlify will use the included configuration:
   - Build command: `npm run build`
   - Publish directory: `.next`
4. Deploy the project.

The site has no login or authentication layer. Netlify publishes it as a normal public website.

For a custom domain, add `NEXT_PUBLIC_SITE_URL` in Netlify’s environment variables with the full URL, for example `https://orbis.art`, then redeploy. Netlify’s own deployment URL is detected automatically when this variable is omitted.

## Production check

```bash
npm run build
npm run start
```

The artwork videos are streamed from the CloudFront URLs defined in `app/page.tsx`.
