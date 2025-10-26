<?php

namespace Database\Factories;

use App\Models\FichePaiement;
use App\Models\Patient;
use App\Models\Consultation;
use Illuminate\Database\Eloquent\Factories\Factory;

class FichePaiementFactory extends Factory
{
    protected $model = FichePaiement::class;

    public function definition(): array
    {
        return [
            'patient_id' => Patient::factory(), // création automatique d’un patient associé
            'consultation_id' => Consultation::factory(), // optionnel si nullable
            'datePaiement' => $this->faker->date(),
            'montantPaye' => $this->faker->randomFloat(2, 10, 200),
            'indicateurPayement' => $this->faker->boolean(),
        ];
    }
}
