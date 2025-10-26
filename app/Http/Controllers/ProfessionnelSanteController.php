<?php

namespace App\Http\Controllers;

use App\Models\ProfessionnelSante;
use App\Models\User;
use App\Models\CentreSante;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;


class ProfessionnelSanteController extends Controller
{
    public function index()
    {
        $professionnels = ProfessionnelSante::with(['user', 'centreSante'])->get();
        return Inertia::render('ProfessionnelSante/Index', [
            'professionnels' => $professionnels,
        ]);
    }

    public function create()
    {
        return Inertia::render('ProfessionnelSante/Create', [
            'centres' => CentreSante::all(['id', 'nom']),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
            'adresse' => 'nullable|string|max:255',
            'dateNaissance' => 'nullable|date',
            'sexe' => 'nullable|in:M,F,Autre',
            'centre_sante_id' => 'nullable|exists:centre_sante,id',
            'specialite' => 'required|string|max:255',
            'numeroLicence' => 'required|string|max:255|unique:professionnel_santes',
            'disponibilite' => 'boolean',
        ]);

        // Création de l'utilisateur
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'adresse' => $request->adresse,
            'dateNaissance' => $request->dateNaissance,
            'sexe' => $request->sexe,
            'role' => 'professionnel', // Rôle défini automatiquement
        ]);

        // Création du professionnel de santé associé
        $professionnel = $user->professionnelSante()->create([
            'centre_sante_id' => $request->centre_sante_id,
            'specialite' => $request->specialite,
            'numeroLicence' => $request->numeroLicence,
            'disponibilite' => $request->disponibilite ?? true,
        ]);

        return redirect()->route('professionnel-sante.index')
            ->with('success', 'Professionnel créé avec succès.');
    }

  public function show(ProfessionnelSante $professionnelSante)
{
    // Charge explicitement les relations avec les colonnes nécessaires
    $professionnelSante->load([
        'user:id,name,email,adresse,dateNaissance,sexe',
        'centreSante:id,nom,adresse,type,disponibilite'
    ]);

    // Log pour débogage
    if ($professionnelSante->centre_sante_id && !$professionnelSante->centreSante) {
        \Log::error("Relation centreSante non chargée", [
            'professionnel_id' => $professionnelSante->id,
            'centre_sante_id' => $professionnelSante->centre_sante_id,
            'loaded_relations' => array_keys($professionnelSante->getRelations())
        ]);
    }

    return Inertia::render('ProfessionnelSante/Show', [
        'professionnel' => $professionnelSante
    ]);
}

    public function edit(ProfessionnelSante $professionnelSante)
    {
        return Inertia::render('ProfessionnelSante/Edit', [
            'professionnel' => [
                'id' => $professionnelSante->id,
                'centre_sante_id' => $professionnelSante->centre_sante_id,
                'specialite' => $professionnelSante->specialite,
                'numeroLicence' => $professionnelSante->numeroLicence,
                'disponibilite' => $professionnelSante->disponibilite,
                'user' => [
                    'name' => $professionnelSante->user->name,
                    'email' => $professionnelSante->user->email,
                    'adresse' => $professionnelSante->user->adresse,
                    'dateNaissance' => $professionnelSante->user->dateNaissance,
                    'sexe' => $professionnelSante->user->sexe,
                ]
            ],
            'centres' => CentreSante::all(['id', 'nom']),
        ]);
    }

    public function update(Request $request, ProfessionnelSante $professionnelSante)
    {
        $request->validate([
            // Validation des champs utilisateur
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $professionnelSante->user_id,
            'password' => 'nullable|string|min:8|confirmed',
            'adresse' => 'nullable|string|max:255',
            'dateNaissance' => 'nullable|date',
            'sexe' => 'nullable|in:M,F,Autre',

            // Validation des champs professionnel
            'centre_sante_id' => 'nullable|exists:centre_sante,id',
            'specialite' => 'required|string|max:255',
            'numeroLicence' => 'required|string|max:255|unique:professionnel_santes,numeroLicence,' . $professionnelSante->id,
            'disponibilite' => 'boolean',
        ]);

        // Mise à jour de l'utilisateur
        $userData = [
            'name' => $request->name,
            'email' => $request->email,
            'adresse' => $request->adresse,
            'dateNaissance' => $request->dateNaissance,
            'sexe' => $request->sexe,
        ];

        if ($request->password) {
            $userData['password'] = Hash::make($request->password);
        }

        $professionnelSante->user()->update($userData);

        // Mise à jour du professionnel
        $professionnelSante->update([
            'centre_sante_id' => $request->centre_sante_id,
            'specialite' => $request->specialite,
            'numeroLicence' => $request->numeroLicence,
            'disponibilite' => $request->disponibilite,
        ]);

        return redirect()->route('professionnel-sante.index')
            ->with('success', 'Professionnel mis à jour avec succès.');
    }

    public function destroy(ProfessionnelSante $professionnelSante)
    {
        // On ne supprime pas l'utilisateur associé, seulement le professionnel
        $professionnelSante->delete();

        return redirect()->route('professionnel-sante.index')
            ->with('success', 'Professionnel supprimé avec succès.');
    }
}