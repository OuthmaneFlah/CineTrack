$content = @"
# CineTrack

Full-stack movie discovery, rating, and personal watchlist app built with a **Laravel** REST API backend and a **React** frontend, proxying data through the OMDb API.

## Features

- Search movies and view details through Laravel endpoints (`/api/movies/search`, `/api/movies/details`) backed by OMDb.
- Token-based authentication (`register`, `login`, `logout`) protected with `TokenAuthMiddleware`.
- Personal watchlist and rating management per authenticated user.

## Project Structure

~~~text
CineTrack/
├── back/          # Laravel backend
├── front/         # React frontend
├── .gitignore
└── README.md
~~~

## Tech Stack

- **Backend:** PHP, Laravel, Eloquent ORM, MySQL
- **Frontend:** JavaScript, React, HTML5, CSS3
- **API:** OMDb API

## Run Locally

### Backend

~~~bash
cd back
copy .env.example .env
composer install
php artisan key:generate
php artisan migrate
php artisan serve
~~~

### Frontend

~~~bash
cd front
npm install
npm start
~~~

## Security & Notes

- `.env`, `vendor/`, `node_modules/`, and local database files are excluded via `.gitignore`.
- Planned improvements: move frontend API URLs to environment variables, expand error handling, and add rate limiting and token expiration.
"@

[System.IO.File]::WriteAllText("$PWD\README.md", $content, [System.Text.Encoding]::UTF8)
