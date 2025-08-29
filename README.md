# iTunes Explorer

A full-stack React and Express app that lets users search the iTunes API for movies, music, podcasts, and more. The user can save a list of their favourites in-session. The search route is protected by a static JSON Web Token (JWT).

## Features

- Search the iTunes API by keyword and media type (movie, podcast, music, audiobook, ebook, all)
- Display cover art, title/artist name, and release date for each result
- Add or remove favourites (stored only in the current session—no database)
- Protect the search endpoint with a static JWT token

## Tech Stack

- Frontend
  - React (Vite)
  - Bootstrap
- Backend
  - Node.js + Express
  - Axios (for iTunes API requests)
  - CORS
  - dotenv (for environment variables)
- Authentication
  - jsonwebtoken (static JWT)

## Prerequisites

- Node.js v16 or newer
- npm or yarn

## Installation & Local Development

## Install backend dependencies

cd server
npm install

## Install frontend dependencies

cd client
npm install

## Run the servers

In server folder, run:

node index.js

in client folder, run:
npm run dev

The app should run on your browser at:

http://localhost:5173
