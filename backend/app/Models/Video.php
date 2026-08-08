<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Video extends Model
{
    /** @use HasFactory<\Database\Factories\VideoFactory> */
    use HasFactory;

    protected $fillable = [
        'admin_id',
        'source_disk_path',
        'status',
        'duration_seconds',
        'thumbnail_path',
        'hls_manifest_path',
        'original_filename',
        'width',
        'height',
        'codec',
        'filesize_bytes',
    ];

    public function uploader(): BelongsTo
    {
        return $this->belongsTo(Admin::class);
    }

    public function renditions(): HasMany
    {
        return $this->hasMany(VideoRendition::class);
    }

    public function episode(): HasOne
    {
        return $this->hasOne(Episode::class);
    }
}
