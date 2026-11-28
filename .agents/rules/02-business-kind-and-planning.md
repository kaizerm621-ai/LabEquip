---
trigger: model_decision
description: "Site classification by business kind (Software, Gaming, Tech, Product, Service, Place) and section planning rules."
---

# Business Kind & Page Planning Rules

The kind of business decides everything. Write the kind on the plan's first line and declare it on the page: the page type on `<html data-type>` and `<meta name="page-type">` (the same value), and `<meta name="site-kind">`; a place adds `<meta name="page-kind" content="place">`.

## 1. Classification by Business Kind

| Brief | page type | site-kind | kind |
|---|---|---|---|
| App, SaaS, AI, developer tool, fintech or banking app, a studio selling its own software | software | software | software |
| A game, a studio launching its game | software | gaming | gaming |
| Hardware or a tech device (a drone, a robot arm, a keyboard) | product | tech | tech |
| Any other physical product or brand (a chair, a bike, coffee beans sold online) | product | other | product |
| People are hired: clinic, law firm, agency, creative studio, trade | service | other | service |
| People come to it: cafe, bar, bakery, restaurant, guesthouse, small hotel, shop, florist, bike shop, gym, local studio | place | other | place |

* "Tech" means site-kind software, gaming, or tech; "other" is everything else.
* Effects, scenes, loops, counts, CSS grounds, dark pages, and dark heroes are tech only.
* An "other" page is photographs, flat colour, type, real icons, the hero's entrance, its dealt moment (photo- or type-led), and the hover layer.

## 2. Page Plan Guidelines

* **Place:** Photographs lead (12 to 20 on full page). The hero is a photograph whenever a frame fits. Visit block on screen two, the offer, the place, orders or booking. Flat grounds, square photographs, one button style.
* **Product and service:** Photographs lead (the product, the people, the rooms, the work). Real icons for tools; flat grounds and one brand band. No shader effects or prints.
* **Every product page:** The product **big** where it stands whole (most of its frame or on the ground at anchor scale), never mid-size in a grey rounded panel on a grey ground; **a different picture each section**; every headline promise pictured; the **swatch changes the picture**; no fact twice.
* **Tech:** The client's own subject leads at true size. Software: live HTML mockups in an `app-frame` showing real work, not generic dashboards. Hardware: real or stand-in photographs. 60 to 80 words a screen outside UI mocks. Exactly one effect and one or two dealt moments in their own sections; maximum 4 live WebGL contexts.
* **One object never carries the page:** The product whole leads the hero and at most two more sections; other visual types (use, parts, world, diagram, context photos) carry the rest.
* **Client slots:** Dedicated frames for trailers, key art, screenshots, CAD renders, or motion videos named in the brief, never left empty.
