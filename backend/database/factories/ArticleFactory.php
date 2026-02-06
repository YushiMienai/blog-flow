<?php

namespace Database\Factories;

use App\Models\Article;
use Illuminate\Database\Eloquent\Factories\Factory;

class ArticleFactory extends Factory
{
    protected $model = Article::class;

    public function definition(): array
    {
        return [
            'title' => $this->faker->sentence(rand(3, 8)),
            'content' => $this->faker->paragraphs(rand(3, 6), true),
            'created_at' => $this->faker->dateTimeBetween('-1 month', 'now'),
        ];
    }
}
?>
