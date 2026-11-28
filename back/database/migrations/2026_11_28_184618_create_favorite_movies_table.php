<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('favorite_movies', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('imdb_id', 50);
            $table->string('title');
            $table->string('year', 20)->nullable();
            $table->string('poster', 500)->nullable();
            $table->decimal('imdb_rating', 4, 1)->default(0);
            $table->integer('runtime')->default(0);
            $table->decimal('user_rating', 4, 1);
            $table->integer('count_rating_decisions')->default(0);
            $table->timestamps();

            $table->unique(['user_id', 'imdb_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('favorite_movies');
    }
};