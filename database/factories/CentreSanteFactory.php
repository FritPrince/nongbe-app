<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\CentreSante>
 */
class CentreSanteFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'nom' => $this->faker->company,
        'adresse' => $this->faker->address,
        'type' => $this->faker->randomElement(['clinique', 'hopital', 'centre médical']),
        'disponibilite' => $this->faker->boolean,
        'image' => $this->faker->imageUrl,
        'latitude' => $this->faker->latitude,
        'longitude' => $this->faker->longitude,
    ];
}

}
