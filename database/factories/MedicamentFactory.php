<?php

namespace Database\Factories;

use App\Models\Medicament;
use Illuminate\Database\Eloquent\Factories\Factory;

class MedicamentFactory extends Factory
{
    protected $model = Medicament::class;

    public function definition(): array
    {
        return [
            'nom' => $this->faker->word,
            'dosage' => $this->faker->randomElement(['250mg', '500mg', '1g']),
        ];
    }
}
