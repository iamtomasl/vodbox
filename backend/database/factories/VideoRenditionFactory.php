<?php

namespace Database\Factories;

use App\Models\Video;
use App\Models\VideoRendition;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<VideoRendition>
 */
class VideoRenditionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $quality = fake()->randomElement(['480p', '720p', '1080p']);

        return [
            'video_id' => Video::factory(),
            'quality' => $quality,
            'disk_path' => "videos/renditions/{$quality}/" . fake()->uuid() . '.m3u8',
            'bitrate' => fake()->numberBetween(1000, 8000),
            'status' => 'done',
        ];
    }
}
