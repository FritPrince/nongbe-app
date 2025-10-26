<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\User;
use App\Models\Patient;
use App\Models\ProfessionnelSante;
use App\Models\CentreSante;
use App\Models\Consultation;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller as BaseController;


class DashboardController extends BaseController
{
    public function __construct()
    {
        // Applique le middleware 'role:admin' à toutes les méthodes
        $this->middleware(['auth', 'role:admin']);
    }

    public function index(Request $request)
    {
        // Vérification supplémentaire (redondante avec le middleware mais plus sécurisée)
        if ($request->user()->role !== 'admin') {
            abort(403, 'Accès non autorisé');
        }

        // Basic statistics
        $stats = [
            'totalPatients' => Patient::count(),
            'newPatientsThisMonth' => Patient::where('created_at', '>=', Carbon::now()->startOfMonth())->count(),
            'totalProfessionals' => ProfessionnelSante::count(),
            'availableProfessionals' => ProfessionnelSante::where('disponibilite', true)->count(),
            'totalHealthCenters' => CentreSante::count(),
            'availableHealthCenters' => CentreSante::where('disponibilite', true)->count(),
            'recentConsultations' => Consultation::whereDate('created_at', '>=', Carbon::now()->subDays(7))->count(),
            'completedConsultations' => Consultation::whereNotNull('notes')->count(),
        ];

        // Reste du code inchangé...
        $patientDemographics = [
            'ageDistribution' => $this->getPatientAgeDistribution(),
            'genderDistribution' => $this->getPatientGenderDistribution(),
        ];

        $recentConsultations = Consultation::with(['patient.user', 'professionnelSante.user'])
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($consultation) {
                return [
                    'id' => $consultation->id,
                    'patient_name' => $consultation->patient->user->name,
                    'professional_name' => $consultation->professionnelSante->user->name,
                    'date' => $consultation->created_at->format('M d, Y'),
                    'completed' => !is_null($consultation->notes),
                ];
            });

        return Inertia::render('dashboard', [
            'stats' => $stats,
            'patientDemographics' => $patientDemographics,
            'recentConsultations' => $recentConsultations,
        ]);
    }

    protected function getPatientAgeDistribution()
    {
        $groups = [
            '0-18' => [0, 18],
            '19-30' => [19, 30],
            '31-45' => [31, 45],
            '46-60' => [46, 60],
            '61+' => [61, 150],
        ];

        $result = [];
        
        foreach ($groups as $label => $range) {
            $count = Patient::whereHas('user', function($query) use ($range) {
                $query->whereRaw("TIMESTAMPDIFF(YEAR, dateNaissance, CURDATE()) BETWEEN ? AND ?", $range);
            })->count();
            
            $result[] = [
                'ageGroup' => $label,
                'count' => $count,
            ];
        }

        return $result;
    }

    protected function getPatientGenderDistribution()
    {
        return User::whereHas('patient')
            ->selectRaw('sexe as gender, count(*) as count')
            ->groupBy('sexe')
            ->get()
            ->map(function ($item) {
                return [
                    'gender' => $item->gender ?? 'Unknown',
                    'count' => $item->count,
                ];
            })
            ->toArray();
    }
}