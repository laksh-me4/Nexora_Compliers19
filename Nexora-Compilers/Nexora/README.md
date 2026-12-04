# Nexora

Nexora is an electronics storefront demo for the Indian market. The main source file is `index.html`. It contains the storefront markup, styles, JavaScript and embedded product images. The project report is `Nexora-Project-Report.pdf`.

## Run locally

1. Install Node.js 18 or later and Python 3 if they are unavailable.
2. Run `npm run build` from this directory. The build has no npm dependencies.
3. Run `npm start`.
4. Open [http://localhost:3000/](http://localhost:3000/). Explore `/catalogue/`, `/pc-builder/`, `/offers/`, `/wishlist/`, `/cart/` and `/login/`.

The build creates a static `dist/` directory with direct-load routes and a copy of the standalone HTML under `dist/downloads/`. GSAP, ScrollTrigger, Lenis and the web fonts load from CDNs. Product images are embedded.

## Try the shopping flow

- Add an item from The Shelf or Spotlight and open the cart.
- Apply `NEXORA10` to a cart subtotal of at least ₹5,000.
- Sign in with `arjun@example.com` and `User@123`.
- Save an item using its heart button, then open Wishlist.

The account, cart, wishlist, reviews, saved PC builds and newsletter are browser-only demos. Checkout is simulated. Use the same browser profile and site address to retain state between visits.
