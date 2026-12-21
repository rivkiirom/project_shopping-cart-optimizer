# Shopping Cart Optimizer

A mobile app that finds the cheapest and closest supermarket for a full shopping cart.
The server downloads and parses real price files published by Israeli supermarket chains (XML/GZ),
compares the total cart price per branch, and combines it with distance using Google Maps.

## Tech Stack
- **Client:** React Native (Expo), React Navigation, Google Maps
- **Server:** Node.js, Express, MongoDB (Mongoose)
- **Data processing:** xml2js, cheerio, puppeteer (price files scraping & parsing)

## Project Structure
- `client/` – React Native app (screens: city, products, shopping cart, results table, map)
- `server/` – Express REST API (MVC: Models / Controllers / Routers)

## Getting Started
### Server
    cd server
    npm install
    npm run dev        # runs on http://localhost:8000 (requires local MongoDB)

### Client
    cd client
    npm install
    cp secrets.example.js secrets.js   # add your Google Maps API key (billing enabled)
    npm start

## Screenshots
(add screenshots here)
