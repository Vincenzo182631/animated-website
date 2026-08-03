# 🌴 IslaDrive — Car Rental Philippines

A responsive, tropical-inspired car rental website for the Philippine market, built for
both tourists and locals. Clean, modern, trustworthy, and easy to book.

## ✨ Features

- **Modern tropical design** — teal/turquoise + sunset-gold palette, wave dividers,
  Ken Burns hero, scroll-reveal animations, animated stat counters.
- **Locally relevant imagery** — hero and vehicle photography generated with the
  **Higgsfield MCP** (`gpt_image_2`), featuring a Palawan-style coastal drive and a
  clean, consistent studio fleet.
- **Full fleet** with filtering — Economy, Sedan, SUV, MPV, Pickup and Premium vehicles
  available in the Philippines, each with model, **seating capacity, transmission,
  fuel type, daily rate (₱)** and **live availability**.
- **3-step rental process** — Choose Your Car → Set Your Trip → Book & Drive.
- **Working inquiry / booking form** — pick-up & return locations, rental dates,
  vehicle type and preferences, with client-side validation and a confirmation modal.
  A quick-search widget in the hero pre-fills the main booking form.
- **Fully responsive** — desktop, tablet and mobile, with an accessible off-canvas nav,
  reduced-motion support and semantic markup.

## 🗂 Project structure

```
index.html            # Single-page site (hero, steps, fleet, booking, FAQ, footer)
css/styles.css        # Tropical theme, layout, responsive rules & animations
js/script.js          # Fleet data, filtering, form logic, modal, animations
assets/images/        # Higgsfield-generated hero, fleet & lifestyle imagery
```

## 🚀 Run locally

```bash
python3 -m http.server 8099
# then open http://localhost:8099
```

No build step — it's plain HTML, CSS and vanilla JavaScript.

## 🎨 Imagery

All photography was generated via the Higgsfield MCP and optimized to progressive JPG
for fast loading. Vehicle names reference popular models available in the Philippines;
swap the entries in the `FLEET` array in `js/script.js` and the matching files in
`assets/images/` to customize the lineup.

---

Mabuhay! 🇵🇭 Built to make exploring the islands simple.
