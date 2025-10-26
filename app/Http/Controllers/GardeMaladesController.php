<?php

namespace App\Http\Controllers;

use App\Models\GardeMalade;
use App\Models\Patient;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;


class GardeMaladesController extends Controller
{
   public function index()
{
    $gardeMalades = GardeMalade::with(['user', 'patients.user'])->get();
    
    return Inertia::render('GardeMalade/Index', [
        'gardeMalades' => $gardeMalades
    ]);
}

    public function create()
    {
        return Inertia::render('GardeMalade/Create', [
            'users' => User::whereDoesntHave('gardeMalade')->get(['id', 'name', 'email']),
            'patients' => Patient::with('user')->get(['id', 'user_id'])
        ]);
    }

    public function store(Request $request)
{
    $request->validate([
        // Validation utilisateur
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => 'required|string|min:8|confirmed',
        'adresse' => 'nullable|string|max:255',
        'dateNaissance' => 'nullable|date',
        'sexe' => 'nullable|in:M,F,Autre',
        
        // Validation garde-malade
        'besoinSpecifiques' => 'required|string',
        'patient_ids' => 'nullable|array',
        'patient_ids.*' => 'exists:patients,id'
    ]);

    // Création de l'utilisateur
    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'adresse' => $request->adresse,
        'dateNaissance' => $request->dateNaissance,
        'sexe' => $request->sexe,
        'role' => 'garde_malade',
    ]);

    // Création du garde-malade
    $gardeMalade = GardeMalade::create([
        'user_id' => $user->id,
        'besoinSpecifiques' => $request->besoinSpecifiques
    ]);

    // Association des patients
    if ($request->patient_ids) {
        $gardeMalade->patients()->attach($request->patient_ids);
    }

    return redirect()->route('garde-malade.index')
        ->with('success', 'Garde-malade créé avec succès');
}
    public function show(GardeMalade $gardeMalade)
    {
        return Inertia::render('GardeMalade/Show', [
            'gardeMalade' => $gardeMalade->load(['user', 'patients.user'])
        ]);
    }

    public function edit(GardeMalade $gardeMalade)
    {
        return Inertia::render('GardeMalade/Edit', [
            'gardeMalade' => $gardeMalade->load(['user', 'patients']),
            'users' => User::whereDoesntHave('gardeMalade')->orWhere('id', $gardeMalade->user_id)->get(['id', 'name', 'email']),
            'allPatients' => Patient::with('user')->get(['id', 'user_id']),
            'currentPatientIds' => $gardeMalade->patients->pluck('id')
        ]);
    }

    public function update(Request $request, GardeMalade $gardeMalade)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id|unique:garde_malades,user_id,'.$gardeMalade->id,
            'besoinSpecifiques' => 'required|string',
            'patient_ids' => 'nullable|array',
            'patient_ids.*' => 'exists:patients,id'
        ]);

        $gardeMalade->update([
            'user_id' => $request->user_id,
            'besoinSpecifiques' => $request->besoinSpecifiques
        ]);

        $gardeMalade->patients()->sync($request->patient_ids ?? []);

        return redirect()->route('garde-malade.index')->with('success', 'Garde-malade mis à jour avec succès');
    }

    public function destroy(GardeMalade $gardeMalade)
    {
        $gardeMalade->patients()->detach();
        $gardeMalade->delete();
        
        return redirect()->route('garde-malade.index')->with('success', 'Garde-malade supprimé avec succès');
    }
}