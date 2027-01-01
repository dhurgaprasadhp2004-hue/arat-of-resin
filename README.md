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
- WhatsApp order handoff to the business number. Customers review the prefilled request and tap Send; they attach the selected photo in WhatsApp.
- Owner information screen explaining where WhatsApp requests arrive.
- Responsive layout and accessible labels for the main controls.
- WhatsApp share link, copy-link action, and social preview metadata.

## Before taking real orders

Favourites and uploaded photos stay in each visitor's browser. When a customer checks the consent box and continues, WhatsApp opens with their name, phone, delivery address, selected design, and notes prefilled for the business number configured in `app.jsx`. The customer must review the message and tap Send; they must attach their photo manually in WhatsApp. The website does not receive or store submitted order data. Online payments are not active.

For a shared owner dashboard and automatic photo storage, configure a Supabase project with Storage and database tables, enable Supabase Auth for the owner, and apply row-level security policies. Store uploaded images in a private bucket with signed access, and keep the service-role key off the client. Then connect the selected payment gateway (to be decided) through a server-side or edge function that verifies the provider's signature/webhook before marking an order paid.

Needed business setup details:

1. Supabase project URL and publishable/anon key (never the service-role key).
2. Owner account email for Supabase Auth.
3. Business WhatsApp number is configured in `app.jsx` as `918431798978`.
4. Chosen payment gateway and its merchant account setup.
5. Real customer photos and approved testimonials for the Happy Customers gallery.

Never paste secret API keys into this repository or a public chat. Use deployment environment variables and server-side secrets for payment credentials.
