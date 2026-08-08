<?php

namespace Database\Factories;

use App\Models\Admin;
use App\Models\Video;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Video>
 */
class VideoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'admin_id' => Admin::factory(),
            'source_disk_path' => 'videos/source/' . fake()->uuid() . '.mp4',
            'status' => 'ready',
            'duration_seconds' => fake()->numberBetween(300, 900),
            'original_filename' => fake()->word() . '.mp4',
            'width' => 1920,
            'height' => 1080,
            'codec' => 'h264',
            'filesize_bytes' => fake()->numberBetween(50_000_000, 500_000_000),
        ];
    }
}
