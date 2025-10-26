<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\ProfessionnelSante>
 */
class ProfessionnelSanteFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'user_id' => \App\Models\User::factory()->create(['role' => 'professionnel'])->id,
        'centre_sante_id' => \App\Models\CentreSante::factory(),
        'specialite' => $this->faker->randomElement(['Cardiologue', 'Généraliste', 'Pédiatre']),
        'numeroLicence' => $this->faker->unique()->numerify('LIC-####'),
        'disponibilite' => $this->faker->boolean,
    ];
}

}
