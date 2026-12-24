# A Christmas Eve Date

A no-build dating-sim story told across separate pages. Open `index.html` directly in a browser, or place the folder under XAMPP's `htdocs` directory and visit `http://localhost/angel/`.

## Story flow

`index.html` → `hey.html` → `ready.html` → `details.html` (car pickup) → `ride.html` (animated drive) → `restaurant.html` (take a seat, receive tulips, open the menu at the table, and choose dinner).

The existing `index.html` and `ready.html` are preserved. The old post-ready pages have been retired; `details.html` now starts the Christmas Eve dinner adventure.

## Customize

- The driver portrait uses `images/me2.jpg`. The passenger portrait uses `images/her.jfif` and appears when the car is entered.
- Edit the restaurant menu and dinner story in `restaurant.html`. The menu offers five mains, six sides, and optional wine pairings.
- Page styling and animations are in `dinner-sim.css`; interactions are in `dinner-sim.js`.

The story is entirely local. There is no backend, tracking, or visitor-data collection.
