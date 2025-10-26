<?php


namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    public function run(): void
{
    \App\Models\User::factory(10)->create();

    \App\Models\CentreSante::factory(5)->create();

    \App\Models\Patient::factory(10)->create();

    \App\Models\ProfessionnelSante::factory(5)->create();

    \App\Models\Consultation::factory(20)->create()->each(function ($consultation) {
        \App\Models\Ordonnance::factory()->create(['consultation_id' => $consultation->id]);
    });

    \App\Models\Medicament::factory(10)->create();

    \App\Models\FichePaiement::factory(20)->create();

    \App\Models\GardeMalade::factory(3)->create();

    \App\Models\GardePatient::factory(5)->create();
}

}
