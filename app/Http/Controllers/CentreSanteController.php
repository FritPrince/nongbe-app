<?php

namespace App\Http\Controllers;

use App\Models\CentreSante;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class CentreSanteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $centres = CentreSante::all();
        return Inertia::render('CentreSante/Index', [
            'centres' => $centres,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('CentreSante/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'adresse' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'disponibilite' => 'boolean',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'latitude' => 'required|numeric|between:-90,90',
            'longitude' => 'required|numeric|between:-180,180',
        ]);

        $data = $validated;

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('centres-sante', 'public');
        }

        // On enlève le traitement des coordonnées comme tableau puisque nous avons des colonnes séparées
        CentreSante::create($data);

        return redirect()->route('centre-sante.index')
            ->with('success', 'Centre de santé créé avec succès.');
    }

    /**
     * Display the specified resource.
     */
    public function show(CentreSante $centreSante)
    {
        return Inertia::render('CentreSante/Show', [
            'centre' => $centreSante,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(CentreSante $centreSante)
    {
        return Inertia::render('CentreSante/Edit', [
            'centre' => $centreSante,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, CentreSante $centreSante)
{
    // Valider les données
    $validated = $request->validate([
        'nom' => 'required|string|max:255',
        'adresse' => 'required|string|max:255',
        'type' => 'required|string|max:255',
        'disponibilite' => 'required|boolean',
        'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        'latitude' => 'required|numeric|between:-90,90',
        'longitude' => 'required|numeric|between:-180,180',
    ]);

    // Gestion de l'image
    $imagePath = $centreSante->image;
    if ($request->hasFile('image')) {
        // Supprimer l'ancienne image
        if ($imagePath) {
            Storage::disk('public')->delete($imagePath);
        }
        $imagePath = $request->file('image')->store('centres-sante', 'public');
    }

    // Mise à jour
    $centreSante->update([
        'nom' => $validated['nom'],
        'adresse' => $validated['adresse'],
        'type' => $validated['type'],
        'disponibilite' => $validated['disponibilite'],
        'image' => $imagePath,
        'latitude' => $validated['latitude'],
        'longitude' => $validated['longitude'],
    ]);

    return redirect()->route('centre-sante.index')
        ->with('success', 'Centre mis à jour avec succès');
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CentreSante $centreSante)
    {
        // Supprimer l'image associée si elle existe
        if ($centreSante->image) {
            Storage::disk('public')->delete($centreSante->image);
        }

        $centreSante->delete();

        return redirect()->route('centre-sante.index')
            ->with('success', 'Centre de santé supprimé avec succès.');
    }
}