<?php

namespace App\Models;

use App\Models\Concerns\HasSlug;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Person extends Model
{
    /** @use HasFactory<\Database\Factories\PersonFactory> */
    use HasFactory, HasSlug;

    protected $fillable = [
        'name',
        'bio',
        'photo_path',
    ];

    protected function slugSource(): string
    {
        return 'name';
    }
}
