# SRP Mattress demo store

A static site: no build step, no database, no API keys.

## Deploy on Vercel

**With GitHub**
1. Put these files in a new GitHub repository. `index.html` must be at the top level.
2. In Vercel choose Add New, Project, and import the repository.
3. Framework Preset: Other. Leave Build Command and Output Directory empty. Press Deploy.

**From a terminal**
1. Install Node.js, then open a terminal in this folder.
2. Run `npx vercel --prod`, sign in and accept the defaults.

## Change things

- Products, prices, coupons, cities, vendor, dealership and query form choices, and FAQ: `data.js`
- Colours and fonts: top of `style.css`
- Logo: `img/srp-logo.webp`. Brand name: search for `SRP` in `index.html` and `app.js`. Browser tab icon: `img/srp-icon.png`.

## What is only a demo

Cart, orders, stock, coupons, vendor and dealership applications, queries, sign-in and admin are saved in the visitor's own browser. Nobody else sees them. No payment is taken and no email or WhatsApp message is sent. The admin page has no login. A live store needs a server, a database, staff login and a payment gateway.

`index.html` has a `noindex` tag so that search engines skip the demo. Remove it for a real launch.

three.js r128 is included under the MIT licence.
