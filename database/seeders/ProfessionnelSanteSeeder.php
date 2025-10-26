<?php


namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Professionnel_sante;

class ProfessionnelSanteSeeder extends Seeder
{
    public function run()
    {
        $professionnels = [
            [
                'user_id' => 2, // Dr. Dupont
                'centre_sante_id' => 1, // Clinique du Soleil
                'specialite' => 'Cardiologie',
                'numeroLicence' => 'MED123456',
                'disponibilite' => true
            ],
            [
                'user_id' => 3, // Dr. Martin
                'centre_sante_id' => 2, // Hôpital Central
                'specialite' => 'Pédiatrie',
                'numeroLicence' => 'MED654321',
                'disponibilite' => true
            ]
        ];

        foreach ($professionnels as $prof) {
            Professionnel_sante::create($prof);
        }
    }
}