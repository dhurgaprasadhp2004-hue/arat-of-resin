# ARAT_OF_RESIN

React storefront and direct customer order workflow for **ARAT_OF_RESIN — Memories Made Timeless**.

## Included

- Premium black, gold, and cream storefront with ten ₹500 frame designs.
- Saved designs and photo previews.
- Sample occasion gallery clearly labelled as concept artwork.
- Customer order form that uploads the order and photo directly to Supabase.
- Owner email sign-in and dashboard with live order updates, private photo links, and status management.
- WhatsApp and copy-link controls for sharing the website itself. Customer orders do not use WhatsApp.

## Website links

- Customer storefront: `https://dhurgaprasadhp2004-hue.github.io/arat-of-resin/`
- Owner dashboard: `https://dhurgaprasadhp2004-hue.github.io/arat-of-resin/?owner=1`

## Connect Supabase before accepting orders

1. Confirm the owner account exists under **Authentication → Users**.
2. For a new Supabase project, replace the zero UUID in `supabase/schema.sql` with the owner's Auth User UID, then run the SQL in the Supabase SQL Editor. The ARAT_OF_RESIN project already has this schema applied.
3. The Project URL, publishable key, and `ordersEnabled` flag are set in `supabase-config.js`. The publishable/anon key is intended for browser use; never put a service-role or secret key there. Owner access is enforced by database policies.
4. In **Authentication → URL Configuration**, add `https://dhurgaprasadhp2004-hue.github.io/arat-of-resin/` to the redirect URL allow list.
5. Publish the updated site files and open the deployed site. Under **Owner dashboard**, enter the owner's email and follow the sign-in link received by email.

Until these steps are complete, the order button stays disabled and no order details are sent. The owner opens **Owner dashboard**, signs in with the email for the Supabase account, and sees new requests there. The private storage bucket allows the owner to view customer photos. Online payment is not active; orders use Cash on Delivery.

