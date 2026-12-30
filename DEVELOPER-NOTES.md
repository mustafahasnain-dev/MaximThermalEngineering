# Notes for the developer

Run locally: `npm install`, then `npm run dev` (or Start-Website.bat on Windows).
node_modules and .next are left out; npm install recreates them.

## Live site
Cloudflare Pages project "maximthermaltrialwebsite" (direct upload), a static export.
- cloudflare/worker.ts handles the enquiry form (/api/contact). Bundle it to `_worker.js` in the output folder.
- Copy cloudflare/_headers and cloudflare/_routes.json into the output folder. public/_redirects is copied by the build.
- The static export needs `output: "export"` and unoptimised images in next.config, and the src/app/api folder left out of that build.

## Still open
- Set RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL in Cloudflare. Phone/email enquiries do not send without them.
- Publish tags inside Google Tag Manager (GTM-K852BVZ4).
- Confirm project and client figures; add business hours, email and social links.
- At the domain switch, check the redirects and submit the sitemap in Search Console.
