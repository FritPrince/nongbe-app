<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Garde_malades;

class GardeMaladeSeeder extends Seeder
{
    public function run()
    {
        $gardes = [
            [
                'user_id' => 5, // Paul Garde
                'besoinSpecifiques' => 'Surveillance continue, aide à la mobilité'
            ],
            [
                'user_id' => 6, // Sophie Soigne
                'besoinSpecifiques' => 'Aide aux repas, prise de médicaments'
            ]
        ];

        foreach ($gardes as $garde) {
            Garde_malades::create($garde);
        }
    }
}