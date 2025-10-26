<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Dossier_medical;

class DossierMedicalSeeder extends Seeder
{
    public function run()
    {
        $dossiers = [
            ['patient_id' => 1], // Jean Patient
            ['patient_id' => 2]  // Marie Malade
        ];

        foreach ($dossiers as $dossier) {
            Dossier_medical::create($dossier);
        }
    }
}