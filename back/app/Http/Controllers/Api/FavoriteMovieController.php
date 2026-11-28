<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\FavoriteMovie;
use Illuminate\Http\Request;

class FavoriteMovieController extends Controller
{
    private function formatMovie(FavoriteMovie $movie): array
    {
        return [
            'id' => $movie->id,
            'imdbID' => $movie->imdb_id,
            'title' => $movie->title,
            'year' => $movie->year,
            'poster' => $movie->poster,
            'imdbRating' => (float) $movie->imdb_rating,
            'runtime' => (int) $movie->runtime,
            'userRating' => (float) $movie->user_rating,
            'countRatingDecisions' => (int) $movie->count_rating_decisions,
        ];
    }

    public function index(Request $request)
    {
        $user = $request->attributes->get('auth_user');

        $movies = FavoriteMovie::where('user_id', $user->id)
            ->latest()
            ->get()
            ->map(fn (FavoriteMovie $movie) => $this->formatMovie($movie));

        return response()->json($movies);
    }

    public function store(Request $request)
    {
        $user = $request->attributes->get('auth_user');

        $validated = $request->validate([
            'imdbID' => ['required', 'string', 'max:50'],
            'title' => ['required', 'string', 'max:255'],
            'year' => ['nullable', 'string', 'max:20'],
            'poster' => ['nullable', 'string', 'max:500'],
            'imdbRating' => ['nullable', 'numeric'],
            'runtime' => ['nullable', 'numeric'],
            'userRating' => ['required', 'numeric', 'min:1', 'max:10'],
            'countRatingDecisions' => ['nullable', 'integer', 'min:0'],
        ]);

        $movie = FavoriteMovie::updateOrCreate(
            [
                'user_id' => $user->id,
                'imdb_id' => $validated['imdbID'],
            ],
            [
                'user_id' => $user->id,
                'title' => $validated['title'],
                'year' => $validated['year'] ?? null,
                'poster' => $validated['poster'] ?? null,
                'imdb_rating' => $validated['imdbRating'] ?? 0,
                'runtime' => $validated['runtime'] ?? 0,
                'user_rating' => $validated['userRating'],
                'count_rating_decisions' => $validated['countRatingDecisions'] ?? 0,
            ]
        );

        return response()->json($this->formatMovie($movie), 201);
    }

    public function destroy(Request $request, string $imdbId)
    {
        $user = $request->attributes->get('auth_user');

        $movie = FavoriteMovie::where('user_id', $user->id)
            ->where('imdb_id', $imdbId)
            ->first();

        if (! $movie) {
            return response()->json(['message' => 'Movie not found'], 404);
        }

        $movie->delete();

        return response()->json(['message' => 'Deleted']);
    }
}