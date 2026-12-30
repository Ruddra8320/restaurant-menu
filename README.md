# Restaurant menu

A phone-friendly menu page in React with made-up sample data. No server needed.

## Setup

1. Install [Node.js](https://nodejs.org) 22.12 or newer.
2. In this folder, run `npm install`.
3. Run `npm run dev` and open the address it prints.

To view it on your phone, connect the phone to the same Wi-Fi, run
`npm run dev -- --host`, and open the "Network" address.

To publish it, run `npm run build` and upload the `dist` folder to any static host.

If PowerShell says "running scripts is disabled", type `npm.cmd` instead of `npm`.

## Where things are

| File | What it does |
|---|---|
| `src/menu.js` | Dishes, prices and categories. Edit this to change the menu. |
| `src/App.jsx` | The main page. Remembers the search text and the quantities. |
| `src/helpers.js` | Price format and dish search. |
| `src/components/SearchBar.jsx` | Search box and category buttons. |
| `src/components/DishCard.jsx` | One dish on the menu. |
| `src/components/QuantityButtons.jsx` | The Add, minus and plus buttons. |
| `src/components/Cart.jsx` | The yellow cart bar, the cart window and the total. |
| `src/styles.css` | Colours, sizes and layout. |
| `public/photos` | Dish photos. |

## Secrets

This page uses no keys. Everything in it is sent to the customer's browser, so
never add a password or secret key here, including in a `VITE_` variable.

Photos are from [Unsplash](https://unsplash.com/license).
