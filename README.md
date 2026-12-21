# WhatsApp Toolkit

A free, browser-based collection of WhatsApp link and campaign utilities, published as part of Doc Sansar.

## Tools
- **Click-to-chat link generator** — create wa.me links with pre-filled messages.
- **Message builder** — prepare reusable sales, support and follow-up messages.
- **UTM campaign URL builder** — add source, medium and campaign parameters to destination URLs.
- **QR code generator** — create and download a PNG QR code from a link or text.
- **WhatsApp link checker** — validate URL syntax and supported WhatsApp hostnames.

## UI and accessibility
The workspace follows the design system used by [Student Calculator](https://github.com/tabhishek0001/student-calculator): DM Sans and Space Grotesk typography, violet accent, slate surfaces, responsive tool navigation, and matching light/dark themes. The light theme is the default.

## SEO pages
Every interactive tool has its own crawlable landing page with a unique title and description, canonical URL, explicit `index,follow`, Open Graph metadata, WebApplication and FAQ structured data, usage instructions, FAQs, related links and a deep link to its corresponding tool panel.

- [Click-to-chat link generator](click-to-chat-link/)
- [WhatsApp message builder](whatsapp-message-builder/)
- [WhatsApp UTM builder](whatsapp-utm-builder/)
- [WhatsApp QR code generator](whatsapp-qr-code-generator/)
- [WhatsApp link checker](whatsapp-link-checker/)

The XML sitemap is available at [sitemap.xml](sitemap.xml).

## Privacy
Phone numbers, messages and campaign values are processed locally by the application. The toolkit does not submit these inputs to its own backend and does not require an account. External static assets (fonts and QRCode.js) are loaded from their configured CDNs.

## Development and validation
This is a static HTML/CSS/JavaScript project with no build step or package installation required.

```bash
node --check assets/js/app.js
node tests/validate.js
```

GitHub Actions runs these checks for pull requests and main-branch pushes. A successful main-branch workflow deploys the static site to GitHub Pages.
