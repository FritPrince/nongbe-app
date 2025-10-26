<?php

namespace App\Http\Controllers;

use App\Models\Analyse;
use App\Models\Patient;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AnalyseController extends Controller
{
    public function index()
    {
        $analyses = Analyse::with(['patient.user'])->get();
        return Inertia::render('Analyses/Index', [
            'analyses' => $analyses
        ]);
    }

    public function create()
{
    $patients = Patient::with('user')->get()->map(function ($patient) {
        return [
            'id' => $patient->id,
            'user' => [
                'name' => $patient->user->name
            ],
            'groupeSanguin' => $patient->groupeSanguin
        ];
    });
    
    return Inertia::render('Analyses/Create', [
        'patients' => $patients
    ]);
}

    public function store(Request $request)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'description' => 'required|string',
            'resultat' => 'required|string',
        ]);

        Analyse::create($request->all());

        return redirect()->route('analyses.index')->with('success', 'Analyse créée avec succès.');
    }

    public function show(Analyse $analysis)
    {
        $analysis->load(['patient.user']);
        return Inertia::render('Analyses/Show', [
            'analysis' => $analysis
        ]);
    }

    public function edit(Analyse $analysis)
{
    $patients = Patient::with('user')->get()->map(function ($patient) {
        return [
            'id' => $patient->id,
            'user' => $patient->user ? [
                'name' => $patient->user->name
            ] : null,
            'groupeSanguin' => $patient->groupeSanguin
        ];
    });
    
    return Inertia::render('Analyses/Edit', [
        'analysis' => $analysis->load(['patient.user']),
        'patients' => $patients
    ]);
}

    public function update(Request $request, Analyse $analysis)
    {
        $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'description' => 'required|string',
            'resultat' => 'required|string',
        ]);

        $analysis->update($request->all());

        return redirect()->route('analyses.index')->with('success', 'Analyse mise à jour avec succès.');
    }

    public function destroy(Analyse $analysis)
    {
        $analysis->delete();
        return redirect()->route('analyses.index')->with('success', 'Analyse supprimée avec succès.');
    }
}