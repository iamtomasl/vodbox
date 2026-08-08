<?php

namespace App\Models;

use App\Models\Concerns\HasSlug;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Category extends Model
{
    /** @use HasFactory<\Database\Factories\CategoryFactory> */
    use HasFactory, HasSlug;

    protected $fillable = [
        'name',
        'sort_order',
    ];

    protected function slugSource(): string
    {
        return 'name';
    }

    public function shows(): HasMany
    {
        return $this->hasMany(Show::class);
    }

    public function episodes(): HasMany
    {
        return $this->hasMany(Episode::class);
    }

    public function articles(): HasMany
    {
        return $this->hasMany(Article::class);
    }
}
