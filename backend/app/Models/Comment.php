<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Comment extends Model
{
    use HasFactory;

    protected $fillable = ['article_id', 'author_name', 'content'];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the article that owns the comment.
     */
    public function article(): BelongsTo
    {
        return $this->belongsTo(Article::class);
    }

    /**
     * Sanitize content before saving.
     */
    public function setContentAttribute($value): void
    {
        $this->attributes['content'] = strip_tags($value);
    }

    /**
     * Sanitize author name before saving.
     */
    public function setAuthorNameAttribute($value): void
    {
        $this->attributes['author_name'] = strip_tags($value);
    }
}
?>
