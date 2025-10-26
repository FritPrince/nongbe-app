<?php

namespace App\Http\Controllers;

use App\Models\Ordonnance;
use App\Models\Consultation;
use App\Models\Medicament;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;


class OrdonnanceController extends Controller
{
    public function index()
{
    $ordonnances = Ordonnance::with([
        'consultation.patient.user',
        'consultation.professionnelSante.user',
        'medicaments'
    ])->latest()->get();

    // Debug: vérifiez la structure des données
    // dd($ordonnances->first());

    return Inertia::render('Ordonnance/Index', [
        'ordonnances' => $ordonnances
    ]);
}

public function create()
{
    // Récupère toutes les consultations avec leur statut ordonnance
    $consultations = Consultation::with(['patient.user', 'professionnelSante.user', 'ordonnance'])
        ->get()
        ->map(function ($consultation) {
            return [
                'id' => $consultation->id,
                'patient_name' => $consultation->patient->user->name ?? 'N/A',
                'professionnel_name' => $consultation->professionnelSante->user->name ?? 'N/A',
                'date' => $consultation->created_at->format('d/m/Y H:i'),
                'has_ordonnance' => $consultation->ordonnance !== null,
            ];
        });

    $medicaments = Medicament::all()->map(function ($medicament) {
        return [
            'id' => $medicament->id,
            'label' => "{$medicament->nom} ({$medicament->dosage})",
        ];
    });

    return Inertia::render('Ordonnance/Create', [
        'consultations' => $consultations,
        'medicaments' => $medicaments,
        'has_available_consultations' => $consultations->contains('has_ordonnance', false)
    ]);
}

    public function store(Request $request)
    {
        $validated = $request->validate([
            'consultation_id' => 'required|exists:consultation,id',
            'renouvelable' => 'boolean',
            'medicaments' => 'array',
            'medicaments.*.id' => 'required|exists:medicaments,id',
            'medicaments.*.posologie' => 'required|string|max:255',
            'medicaments.*.duree' => 'required|string|max:255'
        ]);

        $ordonnance = Ordonnance::create([
            'consultation_id' => $validated['consultation_id'],
            'renouvelable' => $validated['renouvelable'] ?? false
        ]);

        foreach ($validated['medicaments'] as $medicament) {
            $ordonnance->medicaments()->attach($medicament['id'], [
                'posologie' => $medicament['posologie'],
                'duree' => $medicament['duree']
            ]);
        }

        return redirect()->route('ordonnances.index')->with('success', 'Ordonnance créée avec succès.');
    }

    public function show(Ordonnance $ordonnance)
{
    $ordonnance->load([
        'consultation.patient.user',
        'consultation.professionnelSante.user',
        'medicaments' => function($query) {
            $query->withPivot('posologie', 'duree');
        }
    ]);
    

    // Test ici :
    //dd($ordonnance->medicaments);

    return Inertia::render('Ordonnance/Show', [
        'ordonnance' => $ordonnance
    ]);
}

public function edit(Ordonnance $ordonnance)
{
    $ordonnance->load([
        'consultation.patient.user', // Charge patient et son user
        'medicaments'
    ]);
    
    $medicaments = Medicament::all();

    // Debug: vérifiez les données
    // dd($ordonnance->consultation->patient->user);

    return Inertia::render('Ordonnance/Edit', [
        'ordonnance' => $ordonnance,
        'medicaments' => $medicaments
    ]);
}

    public function update(Request $request, Ordonnance $ordonnance)
    {
        $validated = $request->validate([
            'renouvelable' => 'boolean',
            'medicaments' => 'array',
            'medicaments.*.id' => 'required|exists:medicaments,id',
            'medicaments.*.posologie' => 'required|string|max:255',
            'medicaments.*.duree' => 'required|string|max:255'
        ]);

        $ordonnance->update([
            'renouvelable' => $validated['renouvelable'] ?? false
        ]);

        $ordonnance->medicaments()->detach();
        foreach ($validated['medicaments'] as $medicament) {
            $ordonnance->medicaments()->attach($medicament['id'], [
                'posologie' => $medicament['posologie'],
                'duree' => $medicament['duree']
            ]);
        }

        return redirect()->route('ordonnances.index')->with('success', 'Ordonnance mise à jour avec succès.');
    }

    public function destroy(Ordonnance $ordonnance)
    {
        $ordonnance->delete();
        return redirect()->route('ordonnances.index')->with('success', 'Ordonnance supprimée avec succès.');
    }
}