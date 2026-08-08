<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class VideoRendition extends Model
{
    /** @use HasFactory<\Database\Factories\VideoRenditionFactory> */
    use HasFactory;

    protected $fillable = [
        'video_id',
        'quality',
        'disk_path',
        'bitrate',
        'status',
    ];

    public function video(): BelongsTo
    {
        return $this->belongsTo(Video::class);
    }
}
