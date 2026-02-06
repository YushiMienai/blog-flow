<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

class Article extends Model
{
    use HasFactory;

    protected $fillable = ['title', 'content'];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the comments for the article.
     */
    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class)->latest();
    }

    /**
     * Get the excerpt of the article.
     */
    public function excerpt(int $length = 150): string
    {
        return Str::limit(strip_tags($this->content), $length);
    }

    /**
     * Sanitize content before saving.
     */
    public function setContentAttribute($value): void
    {
        $this->attributes['content'] = strip_tags($value);
    }

    /**
     * Sanitize title before saving.
     */
    public function setTitleAttribute($value): void
    {
        $this->attributes['title'] = strip_tags($value);
    }
}
?>
