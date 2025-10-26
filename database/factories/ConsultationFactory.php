<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Consultation>
 */
class ConsultationFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'patient_id' => \App\Models\Patient::factory(),
        'professionnel_sante_id' => \App\Models\ProfessionnelSante::factory(),
        'motifs' => $this->faker->sentence,
        'notes' => $this->faker->optional()->text(100),
    ];
}

}
