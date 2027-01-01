# ARAT_OF_RESIN

React storefront prototype for **ARAT_OF_RESIN — Memories Made Timeless**.

## Preview

Open `index.html` in a browser with internet access. React, React DOM, and Babel are loaded from pinned CDN URLs; the fonts also use Google Fonts. The project can be served from GitHub Pages as a static site.

## Included in this prototype

- Premium black, gold, and cream storefront with welcome hero and main menu.
- Ten resin-inspired frame concepts, all priced at ₹500.
- Save and filter favourite designs.
- Sample occasion gallery clearly labelled as concept artwork, with space for real customer feedback.
- Photo upload, selection, design selection, and order preview.
- Owner dashboard preview for orders saved in the current browser.
- Responsive layout and accessible labels for the main controls.
- WhatsApp share link, copy-link action, and social preview metadata.

## Before taking real orders

The current prototype stores favourites, photos, and preview orders in the visitor's browser. Visitors and the owner do not share this data. It does not send uploaded photographs or order details to the business, and it does not process payments.

For the live customer workflow, configure a Supabase project with Storage and database tables, enable Supabase Auth for the owner, and apply row-level security policies. Store uploaded images in a private bucket with signed access, and keep the service-role key off the client. Then connect the selected payment gateway (to be decided) through a server-side or edge function that verifies the provider's signature/webhook before marking an order paid.

Needed business setup details:

1. Supabase project URL and publishable/anon key (never the service-role key).
2. Owner account email for Supabase Auth.
3. Business WhatsApp number with country code, if WhatsApp ordering is wanted.
4. Chosen payment gateway and its merchant account setup.
5. Real customer photos and approved testimonials for the Happy Customers gallery.

Never paste secret API keys into this repository or a public chat. Use deployment environment variables and server-side secrets for payment credentials.
