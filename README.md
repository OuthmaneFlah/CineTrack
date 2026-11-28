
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

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

    cd back
    composer install
    cp .env.example .env
    php artisan key:generate

### 3. MySQL Database Configuration

Before running the Laravel migrations, you must create a MySQL database.

1. Open MySQL (using phpMyAdmin, MySQL Workbench, or the MySQL command line).
2. Create a database named `movies`.

SQL command:

    CREATE DATABASE movies;

3. Open the `back/.env` file.
4. Replace the default SQLite configuration with the following MySQL configuration:

**Before (Default SQLite in `.env.example`):**

    DB_CONNECTION=sqlite
    # DB_HOST=127.0.0.1
    # DB_PORT=3306
    # DB_DATABASE=laravel
    # DB_USERNAME=root
    # DB_PASSWORD=

    OMDB_API_KEY=your_omdb_api_key_here
    FRONTEND_URL=http://localhost:3000

**After (Configured for MySQL + OMDb Key):**

    DB_CONNECTION=mysql
    DB_HOST=127.0.0.1
    DB_PORT=3306
    DB_DATABASE=movies
    DB_USERNAME=root
    DB_PASSWORD=your_mysql_password_if_any

    OMDB_API_KEY=your_omdb_api_key_here
    FRONTEND_URL=http://localhost:3000

**Important:**
- Replace `your_omdb_api_key_here` with your actual OMDb API key.
- Replace `your_mysql_password_if_any` with your MySQL password. If you don't have one, leave it empty (`DB_PASSWORD=`).
- Make sure MySQL is running before starting the Laravel backend.
- Save the `.env` file after making these changes.

### 4. Run Migrations and Start the Backend

Run the migrations to create the required tables in your MySQL database:

    php artisan migrate

Start the Laravel development server:

    php artisan serve

The backend will be available at:

    http://127.0.0.1:8000

### 5. Frontend Setup

Open a new terminal and navigate to the frontend directory:

    cd front
    npm install
    npm start

The React frontend will be available at:

    http://localhost:3000
