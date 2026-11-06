# Sander Gansen website

Editable source for sandergansen.com: Next.js, React, TypeScript and Markdown, with English and Estonian pages. The production website is a fully static export. Google Tag Manager container GTM-WKBKX9K3 loads through the existing consent controls; GA4 should be configured inside that container, not added as a second direct tag.

## Deploy to Firebase Hosting

Create your Firebase project using the intended Google account, then run from this folder:

```bash
npm install -g firebase-tools
firebase login
firebase projects:list
firebase use --add
firebase deploy --only hosting
```

Select the correct existing Firebase project when prompted. The supplied `firebase.json` deploys only `out/` and runs the build before deployment. Keep this configuration; do not add a single-page-app catch-all rewrite. No account credentials or Firebase project ID are included.

Connect sandergansen.com as the primary custom domain and use gansen.co/www variants as redirects through Firebase's domain setup. At Namecheap, use the exact records Firebase supplies and preserve Google email MX, SPF, DKIM, DMARC and verification records. Review the actual GTM tags and privacy notice before public launch. Sender signup still needs its real provider configuration; workshop interest is not a ticket purchase.

## Put the source on GitHub

Publish the contents of this folder through GitHub Desktop or VS Code's Source Control tools. `package.json`, `src/`, `public/` and `firebase.json` should be at the repository root. A private repository remains a sensible default. Do not commit environment files, credentials, node_modules, .next, out or Firebase cache files.
