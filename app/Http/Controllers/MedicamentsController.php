<?php

namespace App\Http\Controllers;

use App\Models\Medicament;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MedicamentsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $medicaments = Medicament::all();
        return Inertia::render('Medicaments/Index', [
            'medicaments' => $medicaments
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Medicaments/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required|string|max:255',
            'dosage' => 'required|string|max:255',
        ]);

        Medicament::create($request->all());

        return redirect()->route('medicaments.index')->with('success', 'Médicament créé avec succès.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Medicament $medicament)
    {
        return Inertia::render('Medicaments/Show', [
            'medicament' => $medicament
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Medicament $medicament)
    {
        return Inertia::render('Medicaments/Edit', [
            'medicament' => $medicament
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Medicament $medicament)
    {
        $request->validate([
            'nom' => 'required|string|max:255',
            'dosage' => 'required|string|max:255',
        ]);

        $medicament->update($request->all());

        return redirect()->route('medicaments.index')->with('success', 'Médicament mis à jour avec succès.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Medicament $medicament)
    {
        $medicament->delete();
        return redirect()->route('medicaments.index')->with('success', 'Médicament supprimé avec succès.');
    }
}