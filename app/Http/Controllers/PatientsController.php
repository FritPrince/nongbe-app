<?php

namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PatientsController extends Controller
{
    public function index()
    {
        return Inertia::render('Patients/Index', [
            'patients' => Patient::with('user')
                ->latest()
                ->paginate(10)
                ->through(fn ($patient) => [
                    'id' => $patient->id,
                    'name' => $patient->user->name,
                    'email' => $patient->user->email,
                    'groupeSanguin' => $patient->groupeSanguin,
                    'created_at' => $patient->created_at->format('d/m/Y'),
                ]),
        ]);
    }

    public function create()
    {
        return Inertia::render('Patients/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'groupeSanguin' => 'nullable|string',
            'allergies' => 'nullable|string',
            'antecedents' => 'nullable|string',
            'contactProche' => 'nullable|string',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => bcrypt('password'), // À modifier selon votre logique
            'role' => 'patient',
        ]);

        $user->patient()->create([
            'groupeSanguin' => $request->groupeSanguin,
            'allergies' => $request->allergies,
            'antecedents' => $request->antecedents,
            'contactProche' => $request->contactProche,
        ]);

        return redirect()->route('patients.index')->with('success', 'Patient créé avec succès.');
    }

    public function show(Patient $patient)
    {
        return Inertia::render('Patients/Show', [
            'patient' => [
                'id' => $patient->id,
                'name' => $patient->user->name,
                'email' => $patient->user->email,
                'groupeSanguin' => $patient->groupeSanguin,
                'allergies' => $patient->allergies,
                'antecedents' => $patient->antecedents,
                'contactProche' => $patient->contactProche,
                'created_at' => $patient->created_at->format('d/m/Y'),
            ],
        ]);
    }

    public function edit(Patient $patient)
    {
        return Inertia::render('Patients/Edit', [
            'patient' => [
                'id' => $patient->id,
                'name' => $patient->user->name,
                'email' => $patient->user->email,
                'groupeSanguin' => $patient->groupeSanguin,
                'allergies' => $patient->allergies,
                'antecedents' => $patient->antecedents,
                'contactProche' => $patient->contactProche,
            ],
        ]);
    }

    public function update(Request $request, Patient $patient)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,'.$patient->user_id,
            'groupeSanguin' => 'nullable|string',
            'allergies' => 'nullable|string',
            'antecedents' => 'nullable|string',
            'contactProche' => 'nullable|string',
        ]);

        $patient->user->update([
            'name' => $request->name,
            'email' => $request->email,
        ]);

        $patient->update([
            'groupeSanguin' => $request->groupeSanguin,
            'allergies' => $request->allergies,
            'antecedents' => $request->antecedents,
            'contactProche' => $request->contactProche,
        ]);

        return redirect()->route('patients.index')->with('success', 'Patient mis à jour avec succès.');
    }

    public function destroy(Patient $patient)
    {
        $patient->user->delete();
        return redirect()->route('patients.index')->with('success', 'Patient supprimé avec succès.');
    }
}