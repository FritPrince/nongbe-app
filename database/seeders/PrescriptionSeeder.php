<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Prescription;
use App\Models\Prescription_medicament;

class PrescriptionSeeder extends Seeder
{
    public function run()
    {
        $prescriptions = [
            [
                'ordonnance_id' => 1,
                'indications' => 'Prendre 1 comprimé toutes les 6 heures en cas de douleur',
                'periode' => '7 jours'
            ],
            [
                'ordonnance_id' => 2,
                'indications' => 'Prendre 1 comprimé matin et soir pendant les repas',
                'periode' => '10 jours'
            ]
        ];

        foreach ($prescriptions as $prescription) {
            $p = Prescription::create($prescription);
            
            // Associer des médicaments aux prescriptions
            Prescription_medicament::create([
                'prescription_id' => $p->id,
                'medicament_id' => 1 // Paracétamol
            ]);
            
            if ($p->id === 1) {
                Prescription_medicament::create([
                    'prescription_id' => $p->id,
                    'medicament_id' => 2 // Ibuprofène
                ]);
            }
        }
    }
}