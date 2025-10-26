<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Centre_sante;

class CentreSanteSeeder extends Seeder
{
    public function run()
    {
        $centres = [
            [
                'nom' => 'Clinique du Soleil',
                'adresse' => '1 Avenue de la Santé, 75000 Paris',
                'type' => 'Clinique privée',
                'disponibilite' => true
            ],
            [
                'nom' => 'Hôpital Central',
                'adresse' => '5 Rue des Hôpitaux, 69000 Lyon',
                'type' => 'Hôpital public',
                'disponibilite' => true
            ]
        ];

        foreach ($centres as $centre) {
            Centre_sante::create($centre);
        }
    }
}