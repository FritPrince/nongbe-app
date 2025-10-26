<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run()
    {
        // Admin
        User::create([
            'name' => 'Admin System',
            'email' => 'admin@clinique.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'adresse' => '123 Rue Admin, Ville',
            'dateNaissance' => '1980-01-01',
            'sexe' => 'M'
        ]);

        // Professionnels de santé
        $professionnels = [
            [
                'name' => 'Dr. Dupont',
                'email' => 'dr.dupont@clinique.com',
                'password' => Hash::make('password'),
                'role' => 'professionnel',
                'adresse' => '456 Rue Médecin, Ville',
                'dateNaissance' => '1975-05-15',
                'sexe' => 'M'
            ],
            [
                'name' => 'Dr. Martin',
                'email' => 'dr.martin@clinique.com',
                'password' => Hash::make('password'),
                'role' => 'professionnel',
                'adresse' => '789 Rue Docteur, Ville',
                'dateNaissance' => '1982-08-22',
                'sexe' => 'F'
            ]
        ];

        foreach ($professionnels as $prof) {
            User::create($prof);
        }

        // Patients
        $patients = [
            [
                'name' => 'Jean Patient',
                'email' => 'jean.patient@example.com',
                'password' => Hash::make('password'),
                'role' => 'patient',
                'adresse' => '101 Rue Patient, Ville',
                'dateNaissance' => '1990-03-10',
                'sexe' => 'M'
            ],
            [
                'name' => 'Marie Malade',
                'email' => 'marie.malade@example.com',
                'password' => Hash::make('password'),
                'role' => 'patient',
                'adresse' => '202 Rue Malade, Ville',
                'dateNaissance' => '1985-07-20',
                'sexe' => 'F'
            ]
        ];

        foreach ($patients as $patient) {
            User::create($patient);
        }

        // Gardes-malades
        $gardes = [
            [
                'name' => 'Paul Garde',
                'email' => 'paul.garde@example.com',
                'password' => Hash::make('password'),
                'role' => 'garde_malade',
                'adresse' => '303 Rue Garde, Ville',
                'dateNaissance' => '1978-11-05',
                'sexe' => 'M'
            ],
            [
                'name' => 'Sophie Soigne',
                'email' => 'sophie.soigne@example.com',
                'password' => Hash::make('password'),
                'role' => 'garde_malade',
                'adresse' => '404 Rue Soin, Ville',
                'dateNaissance' => '1983-04-18',
                'sexe' => 'F'
            ]
        ];

        foreach ($gardes as $garde) {
            User::create($garde);
        }
    }
}