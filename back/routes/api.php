<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FavoriteMovieController;
use App\Http\Controllers\Api\MovieProxyController;
use Illuminate\Support\Facades\Route;

Route::get('/movies/search', [MovieProxyController::class, 'search']);
Route::get('/movies/details', [MovieProxyController::class, 'details']);

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('token.auth')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/favorites', [FavoriteMovieController::class, 'index']);
    Route::post('/favorites', [FavoriteMovieController::class, 'store']);
    Route::delete('/favorites/{imdbId}', [FavoriteMovieController::class, 'destroy']);
});