<?php

namespace Database\Factories;

use App\Models\Comment;
use Illuminate\Database\Eloquent\Factories\Factory;

class CommentFactory extends Factory
{
    protected $model = Comment::class;

    public function definition(): array
    {
        return [
            'author_name' => $this->faker->name(),
            'content' => $this->faker->paragraph(rand(1, 3)),
            'created_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
        ];
    }
}
?>

