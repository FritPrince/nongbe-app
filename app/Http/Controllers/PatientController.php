<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\CentreSante;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Routing\Controller as BaseController;

class PatientController extends BaseController
{
    /**
     * Applique les middlewares
     */
    public function __construct()
    {
        $this->middleware(['auth', 'verified', 'role:patient']);
    }

    /**
     * Affiche l'espace patient principal
     */
    public function index(Request $request)
    {
        // Validation supplémentaire (redondante avec le middleware pour sécurité renforcée)
        if ($request->user()->role !== 'patient') {
            abort(403, 'Accès réservé aux patients');
        }

        // Récupération ou création du profil patient
        $patient = Patient::firstOrCreate(
            ['user_id' => $request->user()->id],
            [
                'groupeSanguin' => null,
                'allergies' => null,
                'antecedents' => null,
                'contactProche' => null
            ]
        );

        // Chargement des relations nécessaires
        $patient->load(['user', 'consultations' => function($query) {
            $query->latest()->with('professionnelSante.user');
        }]);

        // Prochain rendez-vous
        $nextAppointment = $patient->consultations
            ->where('date', '>=', now())
            ->sortBy('date')
            ->first();

        // Centres de santé avec pagination
       $centresSante = CentreSante::where('disponibilite', true)
    ->get()
    ->map(function ($centre) {
        return [
            'id' => $centre->id,
            'nom' => $centre->nom,
            'adresse' => $centre->adresse,
            'type' => $centre->type,
            'disponibilite' => $centre->disponibilite,
            'image' => $centre->image ? asset('storage/'.$centre->image) : null,
            'latitude' => $centre->latitude,
            'longitude' => $centre->longitude
        ];
    })
    ->toArray();

        return Inertia::render('Patient/Space', [
            'patient' => $patient,
            'nextAppointment' => $nextAppointment ? [
                'id' => $nextAppointment->id,
                'date' => $nextAppointment->date->format('Y-m-d H:i'),
                'professional_name' => $nextAppointment->professionnelSante->user->name,
                'reason' => $nextAppointment->motif
            ] : null,
            'centresSante' => $centresSante
        ]);
    }

    /**
     * Affiche le profil patient
     */
    public function showProfile(Request $request)
    {
        $patient = $request->user()->patient()->firstOrFail();
        
        return Inertia::render('Patient/Profile', [
            'patient' => $patient->load('user'),
            'medicalInfo' => [
                'groupeSanguin' => $patient->groupeSanguin,
                'allergies' => $patient->allergies,
                'antecedents' => $patient->antecedents,
                'contactProche' => $patient->contactProche
            ]
        ]);
    }

    /**
     * Met à jour les informations médicales
     */
    public function updateMedicalInfo(Request $request)
    {
        $validated = $request->validate([
            'groupeSanguin' => 'nullable|string|max:10',
            'allergies' => 'nullable|string|max:255',
            'antecedents' => 'nullable|string',
            'contactProche' => 'nullable|string|max:255'
        ]);

        $patient = $request->user()->patient;
        $patient->update($validated);

        return back()->with('success', 'Informations médicales mises à jour');
    }
}