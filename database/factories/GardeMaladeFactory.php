<?php

namespace Database\Factories;

use App\Models\GardeMalade;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class GardeMaladeFactory extends Factory
{
    protected $model = GardeMalade::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(), // génère un utilisateur lié
            'besoinSpecifiques' => $this->faker->sentence(),
        ];
    }
}
