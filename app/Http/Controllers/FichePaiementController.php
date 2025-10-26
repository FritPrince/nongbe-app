<?php

namespace App\Http\Controllers;

use App\Models\FichePaiement;
use App\Models\Patient;
use App\Models\Consultation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FichePaiementController extends Controller
{
    public function index()
    {
        $fiches = FichePaiement::with(['patient.user', 'consultation'])
            ->orderBy('datePaiement', 'desc')
            ->get();

        return Inertia::render('FichePaiement/Index', [
            'fiches' => $fiches
        ]);
    }

    public function create()
{
    $patients = Patient::with('user')->get()->map(function ($patient) {
        return [
            'id' => $patient->id,
            'user' => [ // Structure cohérente avec l'interface TypeScript
                'name' => $patient->user->name
            ]
        ];
    });

    $consultations = Consultation::whereDoesntHave('fichePaiement')
        ->with('patient.user')
        ->get()
        ->map(function ($consultation) {
            return [
                'id' => $consultation->id,
                'date' => $consultation->date_consultation,
                'patient_name' => $consultation->patient->user->name
            ];
        });

    return Inertia::render('FichePaiement/Create', [
        'patients' => $patients,
        'consultations' => $consultations
    ]);
}

    public function store(Request $request)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'consultation_id' => 'nullable|exists:consultation,id',
            'datePaiement' => 'required|date',
            'montantPaye' => 'required|numeric|min:0',
            'indicateurPayement' => 'required|boolean'
        ]);

        FichePaiement::create($request->all());

        return redirect()->route('fiche-paiement.index')
            ->with('success', 'Fiche de paiement créée avec succès');
    }

    public function show(FichePaiement $fichePaiement)
    {
        $fichePaiement->load(['patient.user', 'consultation']);

        return Inertia::render('FichePaiement/Show', [
            'fiche' => $fichePaiement
        ]);
    }

    public function edit(FichePaiement $fichePaiement)
    {
        $patients = Patient::with('user')->get()->map(function ($patient) {
            return [
                'id' => $patient->id,
                'name' => $patient->user->name
            ];
        });

        $consultations = Consultation::with('patient.user')->get()
            ->map(function ($consultation) {
                return [
                    'id' => $consultation->id,
                    'date' => $consultation->date_consultation,
                    'patient_name' => $consultation->patient->user->name
                ];
            });

        return Inertia::render('FichePaiement/Edit', [
            'fiche' => $fichePaiement,
            'patients' => $patients,
            'consultations' => $consultations
        ]);
    }

    public function update(Request $request, FichePaiement $fichePaiement)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'consultation_id' => 'nullable|exists:consultations,id',
            'datePaiement' => 'required|date',
            'montantPaye' => 'required|numeric|min:0',
            'indicateurPayement' => 'required|boolean'
        ]);

        $fichePaiement->update($request->all());

        return redirect()->route('fiche-paiement.index')
            ->with('success', 'Fiche de paiement mise à jour avec succès');
    }

    public function destroy(FichePaiement $fichePaiement)
    {
        $fichePaiement->delete();

        return redirect()->route('fiche-paiement.index')
            ->with('success', 'Fiche de paiement supprimée avec succès');
    }
}