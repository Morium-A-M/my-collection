# Passport to Nowhere

A small React website about fictional places from movies, dramas and anime that I would love to visit. It shows a list of places, lets you search them, and opens each place on its own page.

## Student information

- **Name:** Morium Akter Mitu
- **Student ID:** C253218
- **Topic:** Fictional places from movies and shows
- **Hardest part:** Understanding that useParams gives the id as text, not a number. At first my detail page showed "Place not found" for every place, because "1" is not equal to 1. I fixed it by converting the id with Number(id) before using find().

## Pages

| Address | What it shows |
|---|---|
| `/` | Welcome message and the number of places, counted from the data |
| `/items` | Search box, count line ("Showing 3 of 7"), and one card per place |
| `/items/:id` | One place with all its details and a button back to the list |
| `/about` | My name, ID, topic and why I chose it |
| anything else | A 404 page with a link home |

## Built with

React (Vite), react-router-dom and plain CSS. No other packages.

## Project structure

- `src/data/items.js` - the list of places
- `src/components/` - Navbar.jsx and ItemCard.jsx
- `src/pages/` - Home.jsx, Items.jsx, ItemDetail.jsx, About.jsx and NotFound.jsx
- `src/App.jsx` - the routes
- `src/main.jsx` - starts the app inside BrowserRouter
- `src/index.css` - all the styling

## How to run

1. Run `npm install`
2. Run `npm run dev`
3. Open http://localhost:5173 in the browser