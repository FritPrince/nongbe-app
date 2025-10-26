<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Analyse;

class AnalyseSeeder extends Seeder
{
    public function run()
    {
        $analyses = [
            [
                'patient_id' => 1,
                'description' => 'Analyse sanguine complète',
                'resultat' => 'Taux de cholestérol légèrement élevé'
            ],
            [
                'patient_id' => 2,
                'description' => 'Test de glycémie',
                'resultat' => 'Glycémie à jeun: 1.10 g/L'
            ]
        ];

        foreach ($analyses as $analyse) {
            Analyse::create($analyse);
        }
    }
}