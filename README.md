# Taylor Wood Events website

The website for Taylor Wood Events, owned by Taylor Wood Group Ltd (Katie Wood and Stephanie Taylor).

Live address (once connected): https://taylorwoodevents.co.uk

## What's here

| File or folder | What it is |
| --- | --- |
| `index.html` | The whole site: every page lives in this one file and is shown by the menu (Home, Weddings, Celebrations, Corporate, Kitchen Garden, What's on, About, Enquire), plus Booking terms and Privacy from the footer |
| `images/` | Photos used on the site (photo-01 to photo-50, plus the logo files) |
| `.github/workflows/deploy.yml` | Publishes `index.html` and `images/` to Netlify whenever `main` changes. Needs two repository secrets: `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` |

## How changes are made

1. Make the change to the files (for example `index.html` or a photo in `images/`).
2. Save it to GitHub on the `main` branch.
3. GitHub sends the new version to Netlify, which publishes it within a minute or two (see `.github/workflows/deploy.yml`).

Every change is kept in the history, so anything can be undone.

## Status

The site is still in draft and is hidden from search engines (`noindex` in `index.html`). Remove that line at launch (target 27 December 2026).

Updated 5 December 2026 (evening): the agreed brand logo is on every page (`images/logo.svg`, with `logo-on-charcoal.svg` for the footer and `logo-mark.svg` for phones) and the monogram is the browser icon (`images/favicon.svg`, `apple-touch-icon.png`). Concierge items show no prices (quote on request). The Spring Tea Dance is on Saturday 8 May 2027, VE Day. 50 photos. Business phone 0115 654 4151 (tel:+441156544151) is in every footer and on the Enquire page, with opening hours.

Updated 5 December 2026 (night): tickets are sold through Ticket Tailor (box office https://buytickets.at/taylorwoodevents) with payments by Stripe. The Book seats buttons for the four ticketed events open the box office in a new tab; each has a `data-tickets` attribute with the event name, so it can be pointed at its own event page once that event is published. Restore at the Rectory (Reserve a place) and the Christmas Market (Book a stall) still go to the enquiry form. New pages: `#booking-terms` and `#privacy`, linked from every footer and the enquiry form. Both are drafts to be checked by a solicitor before launch. Instagram is @taylorwoodevents. Testimonials, the Celebrations gallery, Corporate client logos and About partner names are hidden (search the HTML for "hidden until launch") and due for review on 1 January 2027.

The go live checklist lives in the Taylor Wood website launch plan doc.

## Accounts

| Service | Used for |
| --- | --- |
| GitHub (TaylorWoodEvents) | Stores the website files |
| Netlify | Hosts the website and its forms |
| Ticket Tailor and Stripe | Ticket sales and card payments |
| Porkbun | Domains: taylorwoodevents .co.uk, .com, .uk, .net (renew 28 Nov 2027, auto renew on) |
| Google Workspace | Email for Katie and Stephie, and the shared hello@ |

Never store passwords in this repository.
