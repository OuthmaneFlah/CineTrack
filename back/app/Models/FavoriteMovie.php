<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FavoriteMovie extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'imdb_id',
        'title',
        'year',
        'poster',
        'imdb_rating',
        'runtime',
        'user_rating',
        'count_rating_decisions',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}