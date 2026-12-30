# Price Calculator

A small Node.js price calculator built around composable helper functions for discounts, tax on the discounted subtotal, final pricing, and summary objects. https://roadmap.sh/projects/js-price-calculator

## Functions

- `calculateDiscount(price, discountPercent)` — Calculates the dollar discount amount from the original price.
- `calculateTax(priceAfterDiscount, taxPercent)` — Calculates tax on the discounted price.
- `calculateFinalPrice(price, discountPercent, taxPercent)` — Applies the discount first, calculates tax on the discounted subtotal, and returns the final price.
- `createPriceSummary(price, discountPercent, taxPercent)` — Builds a summary object containing `price`, `discount`, `tax`, and `finalPrice`.

## Usage

```bash
node index.js
