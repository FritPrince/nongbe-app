<?php

namespace App\Http\Controllers;

use App\Models\Dossier_medical;
use App\Models\Patient;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Illuminate\Support\Facades\Storage;

class DossierMedicalController extends Controller
{
    public function index()
    {
        return inertia('DossierMedical/Index', [
            'dossiers' => Dossier_medical::with('patient.user')
                ->latest()
                ->paginate(10)
                ->through(fn ($dossier) => [
                    'id' => $dossier->id,
                    'patient_name' => $dossier->patient->user->name,
                    'created_at' => $dossier->created_at->format('d/m/Y'),
                    'qr_code_url' => $dossier->qr_code_url,
                ]),
        ]);
    }

    public function create()
    {
        return inertia('DossierMedical/Create', [
            'patients' => Patient::with('user')->get()->map(fn ($patient) => [
                'id' => $patient->id,
                'name' => $patient->user->name,
            ]),
        ]);
    }

    public function store()
    {
        $dossier = Dossier_medical::create(request()->validate([
            'patient_id' => 'required|exists:patients,id',
        ]));

        // Generate QR Code
        $url = route('dossier-medical.show', $dossier->id);
        $qrCode = QrCode::format('png')->size(200)->generate($url);
        
        $fileName = 'qr_codes/dossier-'.$dossier->id.'.png';
        Storage::disk('public')->put($fileName, $qrCode);
        
        $dossier->update(['qr_code_path' => $fileName]);

        return redirect()->route('dossier-medical.index')->with('success', 'Dossier créé avec succès.');
    }

    public function show(Dossier_medical $dossierMedical)
    {
        return inertia('DossierMedical/Show', [
            'dossier' => [
                'id' => $dossierMedical->id,
                'patient_name' => $dossierMedical->patient->user->name,
                'created_at' => $dossierMedical->created_at->format('d/m/Y H:i'),
                'qr_code_url' => $dossierMedical->qr_code_url,
            ],
        ]);
    }

    public function edit(Dossier_medical $dossierMedical)
    {
        return inertia('DossierMedical/Edit', [
            'dossier' => [
                'id' => $dossierMedical->id,
                'patient_id' => $dossierMedical->patient_id,
            ],
            'patients' => Patient::with('user')->get()->map(fn ($patient) => [
                'id' => $patient->id,
                'name' => $patient->user->name,
            ]),
        ]);
    }

    public function update(Dossier_medical $dossierMedical)
    {
        $dossierMedical->update(request()->validate([
            'patient_id' => 'required|exists:patients,id',
        ]));

        return redirect()->route('dossier-medical.index')->with('success', 'Dossier mis à jour.');
    }

    public function destroy(Dossier_medical $dossierMedical)
    {
        Storage::disk('public')->delete($dossierMedical->qr_code_path);
        $dossierMedical->delete();
        
        return back()->with('success', 'Dossier supprimé.');
    }

    public function print(Dossier_medical $dossierMedical)
    {
        return inertia('DossierMedical/Print', [
            'dossier' => [
                'id' => $dossierMedical->id,
                'patient_name' => $dossierMedical->patient->user->name,
                'qr_code_url' => $dossierMedical->qr_code_url,
            ],
        ]);
    }
}