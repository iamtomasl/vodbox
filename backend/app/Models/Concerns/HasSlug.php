<?php

namespace App\Models\Concerns;

use Illuminate\Support\Str;

trait HasSlug
{
    protected static function bootHasSlug(): void
    {
        static::saving(function ($model) {
            $source = $model->{$model->slugSource()};

            if (filled($source)) {
                $model->slug = Str::slug($source);
            }
        });
    }

    protected function slugSource(): string
    {
        return 'title';
    }
}
