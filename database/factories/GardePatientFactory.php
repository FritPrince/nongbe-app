<?php

namespace Database\Factories;

use App\Models\GardePatient;
use App\Models\Patient;
use App\Models\GardeMalade;
use Illuminate\Database\Eloquent\Factories\Factory;

class GardePatientFactory extends Factory
{
    protected $model = GardePatient::class;

    public function definition(): array
    {
        return [
            'patient_id' => Patient::factory(),
            'garde_malade_id' => GardeMalade::factory(),
        ];
    }
}
