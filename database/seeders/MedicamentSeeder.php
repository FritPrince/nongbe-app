<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Medicaments;

class MedicamentSeeder extends Seeder
{
    public function run()
    {
        $medicaments = [
            [
                'nom' => 'Paracétamol',
                'dosage' => '500mg'
            ],
            [
                'nom' => 'Ibuprofène',
                'dosage' => '400mg'
            ],
            [
                'nom' => 'Amoxicilline',
                'dosage' => '1g'
            ]
        ];

        foreach ($medicaments as $medicament) {
            Medicaments::create($medicament);
        }
    }
}