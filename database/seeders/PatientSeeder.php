<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Patient;

class PatientSeeder extends Seeder
{
    public function run()
    {
        $patients = [
            [
                'user_id' => 3, // Jean Patient
                'groupeSanguin' => 'A+',
                'allergies' => 'Pollen, Penicilline',
                'antecedents' => 'Hypertension',
                'contactProche' => 'Sophie Dupont - 0601020304'
            ],
            [
                'user_id' => 4, // Marie Malade
                'groupeSanguin' => 'O-',
                'allergies' => 'Aucune',
                'antecedents' => 'Diabète type 2',
                'contactProche' => 'Pierre Martin - 0602030405'
            ]
        ];

        foreach ($patients as $patient) {
            Patient::create($patient);
        }
    }
}