<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Ordonnance;

class OrdonnanceSeeder extends Seeder
{
    public function run()
    {
        $ordonnances = [
            [
                'consultation_id' => 1,
                'renouvelable' => true
            ],
            [
                'consultation_id' => 2,
                'renouvelable' => false
            ]
        ];

        foreach ($ordonnances as $ordonnance) {
            Ordonnance::create($ordonnance);
        }
    }
}