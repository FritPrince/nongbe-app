<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Consultation;
use Carbon\Carbon;

class ConsultationSeeder extends Seeder
{
    public function run()
    {
        $consultations = [
            [
                'patient_id' => 1,
                'professionnel_sante_id' => 1,
                'motifs' => 'Douleurs thoraciques',
                'notes' => 'Patient se plaint de douleurs thoraciques intermittentes'
            ],
            [
                'patient_id' => 2,
                'professionnel_sante_id' => 2,
                'motifs' => 'Contrôle diabète',
                'notes' => 'Contrôle trimestriel du diabète'
            ]
        ];

        foreach ($consultations as $consultation) {
            Consultation::create($consultation);
        }
    }
}