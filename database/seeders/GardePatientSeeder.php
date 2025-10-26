<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Garde_patients;

class GardePatientSeeder extends Seeder
{
    public function run()
    {
        $assignations = [
            [
                'patient_id' => 1,
                'garde_malades_id' => 1
            ],
            [
                'patient_id' => 2,
                'garde_malades_id' => 2
            ]
        ];

        foreach ($assignations as $assignation) {
            Garde_patients::create($assignation);
        }
    }
}