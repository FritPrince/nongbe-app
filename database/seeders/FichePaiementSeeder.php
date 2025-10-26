<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Fiche_paiement;
use Carbon\Carbon;

class FichePaiementSeeder extends Seeder
{
    public function run()
    {
        $fiches = [
            [
                'patient_id' => 1,
                'consultation_id' => 1,
                'datePaiement' => Carbon::now()->subDays(5),
                'montantPaye' => 25.00,
                'indicateurPayement' => true
            ],
            [
                'patient_id' => 2,
                'consultation_id' => 2,
                'datePaiement' => Carbon::now()->subDays(2),
                'montantPaye' => 30.00,
                'indicateurPayement' => true
            ]
        ];

        foreach ($fiches as $fiche) {
            Fiche_paiement::create($fiche);
        }
    }
}