<?php

namespace App\Http\Controllers;

use App\Models\Consultation;
use App\Models\Patient;
use App\Models\ProfessionnelSante ;
use Illuminate\Http\Request;

class ConsultationController extends Controller
{
    public function index()
    {
        return inertia('Consultation/Index', [
            'consultations' => Consultation::with(['patient.user', 'professionnelSante.user'])
                ->latest()
                ->paginate(10)
        ]);
    }

    public function create()
    {
        return inertia('Consultation/Create', [
            'patients' => Patient::with('user')->get()->map(fn($p) => [
                'id' => $p->id,
                'name' => $p->user->name
            ]),
            'professionnels' => ProfessionnelSante::with('user')->get()->map(fn($p) => [
                'id' => $p->id,
                'name' => $p->user->name
            ])
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'professionnel_sante_id' => 'required|exists:professionnel_santes,id',
            'motifs' => 'required|string',
            'notes' => 'nullable|string'
        ]);

        Consultation::create($validated);

        return redirect()->route('consultations.index')->with('success', 'Consultation créée avec succès');
    }

    public function show(Consultation $consultation)
    {
        return inertia('Consultation/Show', [
            'consultation' => $consultation->load(['patient.user', 'professionnelSante.user'])
        ]);
    }

    public function edit(Consultation $consultation)
    {
        return inertia('Consultation/Edit', [
            'consultation' => $consultation,
            'patients' => Patient::with('user')->get()->map(fn($p) => [
                'id' => $p->id,
                'name' => $p->user->name
            ]),
            'professionnels' => ProfessionnelSante::with('user')->get()->map(fn($p) => [
                'id' => $p->id,
                'name' => $p->user->name
            ])
        ]);
    }

    public function update(Request $request, Consultation $consultation)
    {
        $validated = $request->validate([
            'patient_id' => 'required|exists:patients,id',
            'professionnel_sante_id' => 'required|exists:professionnel_santes,id',
            'motifs' => 'required|string',
            'notes' => 'nullable|string'
        ]);

        $consultation->update($validated);

        return redirect()->route('consultations.index')->with('success', 'Consultation mise à jour');
    }

    public function destroy(Consultation $consultation)
    {
        $consultation->delete();
        return back()->with('success', 'Consultation supprimée');
    }
}