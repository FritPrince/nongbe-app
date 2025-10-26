<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Patient>
 */
class PatientFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
{
    return [
        'user_id' => \App\Models\User::factory()->create(['role' => 'patient'])->id,
        'groupeSanguin' => $this->faker->randomElement(['A+', 'A-', 'B+', 'O+', 'O-', 'AB+']),
        'allergies' => $this->faker->text(50),
        'antecedents' => $this->faker->text(100),
        'contactProche' => $this->faker->phoneNumber,
    ];
}

}
