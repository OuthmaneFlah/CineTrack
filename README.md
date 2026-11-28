
# CineTrack

Full-stack movie discovery, rating, and personal watchlist app built with a **Laravel** REST API backend and a **React** frontend, proxying data through the OMDb API.

## Features

- Search movies (3+ characters) and view details via Laravel endpoints (`/api/movies/search`, `/api/movies/details`) backed by OMDb.
- Token-based authentication (`register`, `login`, `logout`) protected with `TokenAuthMiddleware`.
- Personal watchlist and rating management per authenticated user.

## Project Structure

    CineTrack/
    ├── back/          # Laravel backend
    ├── front/         # React frontend
    ├── .gitignore
    └── README.md

## Tech Stack

- **Backend:** PHP, Laravel, Eloquent ORM, MySQL
- **Frontend:** JavaScript, React, HTML5, CSS3
- **API:** OMDb API

## Run Locally

### 1. Get a Free OMDb API Key

`.env` is excluded for security, so you need your own key:

1. Request a free key at [omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx) (1,000 daily requests).
2. Activate it via the confirmation email sent by OMDb.

### 2. Backend

    cd back
    cp .env.example .env
    composer install
    php artisan key:generate

Add your database settings and OMDb key to `back/.env`:

    OMDB_API_KEY=your_api_key_here

Run migrations and start the server:

    php artisan migrate
    php artisan serve

### 3. Frontend

    cd front
    npm install
    npm start
