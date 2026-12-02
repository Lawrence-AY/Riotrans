# Riotrans Ventures

A five-page React + Vite website. Run `npm install` then `npm run dev`. Run `npm run build` to generate `dist`, and `npm run preview` to preview the production build.

React Router uses browser history. Configure the production host to serve index.html for unknown paths.

The contact form validates required information and prepares an email draft. It does not send or store enquiries. A text download is available if no email app is configured. Add a backend before offering direct submission.

Before public launch, confirm the proposed company copy and services, supply telephone/address/hours, and add reviewed legal policies. Photography is illustrative stock imagery from Unsplash; it does not depict an asserted Riotrans fleet or facility. Google Fonts requires an internet connection, with system font fallbacks.


The header and footer use the supplied transparent Riotrans_Ventures_Logo-bg.png unchanged; the footer has no background panel; CSS crops the surrounding empty canvas for a readable wordmark. The favicon also references this supplied artwork. Services and Operations feature AI-generated illustrative scenes, not actual Riotrans facilities or staff. Optimized JPEG files are served with explicit dimensions and lazy loading; original PNG files are retained. See IMAGE-PROMPTS.md for generation prompts.

Vercel deployment: select the directory containing package.json and vercel.json as the Root Directory (riotrans-website if importing the parent folder). The included configuration uses Vite, builds with npm run build, serves dist, and rewrites client-side routes to index.html so direct links and page refreshes work.
