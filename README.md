# Kanz Bakery

Kanz Bakery is a complete mobile-responsive static web app for a warm, elegant bakery storefront. It includes a home page, about section, browsable menu, local ratings, persistent cart, catering request form, and contact information.

## Features

- Responsive navigation for mobile, tablet, and desktop screens.
- Warm cream, beige, brown, and gold visual theme.
- Hero section with clear calls to action.
- About section with bakery story and highlights.
- Menu products with categories, placeholder photos, descriptions, prices, quantity selectors, and star ratings.
- Shopping cart with quantity controls, per-item totals, total price, and localStorage persistence.
- Ratings saved in localStorage so they remain after refreshing the page.
- Bulk-order and catering form with event details, selected items, contact information, notes, and validation.
- Contact section with address, phone, email, opening hours, and social links.
- Smooth scrolling, animations, and hover effects.

## Project Structure

```text
.
├── index.html   # Main page markup and sections
├── styles.css   # Responsive styling and bakery theme
├── script.js    # Products, cart, ratings, form validation, and interactions
└── README.md    # Project documentation
```

## How to Run

No build tools are required. Open `index.html` directly in a browser, or serve the folder with a small local web server.

### Option 1: Open directly

Double-click `index.html` or open it from your browser.

### Option 2: Serve locally

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## How to Use

1. Use the navigation menu to jump between Home, About, Menu, Cart, Catering, and Contact.
2. In the Menu section, select a category to filter products.
3. Rate items using the 1 to 5 star controls.
4. Enter a quantity and click **Add to Cart**.
5. Adjust quantities or remove items in the Cart section.
6. Complete the catering form and select at least one bakery item quantity before submitting.

## Notes

- Product images use Unsplash placeholder URLs.
- Cart selections and item ratings are stored in the browser's `localStorage`.
- The catering form validates required fields, email format, phone format, guest count, and item selection.
