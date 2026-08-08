<?php

namespace Database\Factories;

use App\Models\Series;
use App\Models\Show;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Series>
 */
class SeriesFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'show_id' => Show::factory(),
            'title' => 'Řada ' . fake()->numberBetween(1, 10),
            'sort_order' => fake()->numberBetween(0, 20),
        ];
    }
}
