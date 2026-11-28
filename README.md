Markdown
# CineTrack

A full-stack movie discovery, rating, and personal watchlist web application built with a **Laravel** REST API backend and a **React** frontend, proxying movie data through the OMDb API.

## Overview & Key Features

CineTrack separates the frontend and backend into two clean directories so client state, API communication, and server-side logic remain decoupled and maintainable:

- **Movie Search & Details:** Search movies by title and view detailed metadata through backend proxy endpoints (`/api/movies/search`, `/api/movies/details`) connected to the OMDb API.
- **User Authentication:** Register, log in, log out, and protect private routes using token-based authentication and middleware (`TokenAuthMiddleware`).
- **Personal Watchlist & Ratings:** Authenticated users can save movies to their personal watchlist, manage ratings/favorites, and remove items from their list.

## Project Structure

```text
CineTrack/
├── back/          # Laravel backend (routes, controllers, middleware, migrations, models)
├── front/         # React frontend (components, views, API calls, styling)
├── .gitignore
└── README.md
Tech Stack
Backend: PHP, Laravel, Eloquent ORM, SQLite / relational database migrations

Frontend: JavaScript, React, HTML5, CSS3

External API: OMDb API (proxied via Laravel)

Run Locally
Backend
Bash
cd back
copy .env.example .env
composer install
php artisan key:generate
php artisan migrate
php artisan serve
Frontend
Bash
cd front
npm install
npm start
