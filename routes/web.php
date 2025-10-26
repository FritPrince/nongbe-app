<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\PatientsController;
use App\Http\Controllers\DossierMedicalController;
use App\Http\Controllers\ConsultationController;
use App\Http\Controllers\OrdonnanceController;
use App\Http\Controllers\MedicamentsController;
use App\Http\Controllers\AnalyseController;
use App\Http\Controllers\FichePaiementController;
use App\Http\Controllers\CentreSanteController;
use App\Http\Controllers\ProfessionnelSanteController;
use App\Http\Controllers\GardeMaladesController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PatientController;


Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');


Route::middleware(['auth', 'verified'])->group(function () {
    // Routes pour les patients
    Route::get('/patients', [PatientsController::class, 'index'])->name('patients.index');
    Route::get('/patients/create', [PatientsController::class, 'create'])->name('patients.create');
    Route::post('/patients', [PatientsController::class, 'store'])->name('patients.store');
    Route::get('/patients/{patient}', [PatientsController::class, 'show'])->name('patients.show');
    Route::get('/patients/{patient}/edit', [PatientsController::class, 'edit'])->name('patients.edit');
    Route::put('/patients/{patient}', [PatientsController::class, 'update'])->name('patients.update');
    Route::delete('/patients/{patient}', [PatientsController::class, 'destroy'])->name('patients.destroy');
});
Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('dossier-medical', DossierMedicalController::class)->except(['show']);
    Route::get('dossier-medical/{dossierMedical}/print', [DossierMedicalController::class, 'print'])
        ->name('dossier-medical.print');
    Route::get('dossier-medical/{dossierMedical}', [DossierMedicalController::class, 'show'])
        ->name('dossier-medical.show');
});
Route::resource('consultations', ConsultationController::class);
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
});
Route::middleware(['auth', 'verified'])->group(function () {
    // Routes pour la gestion des ordonnances
    Route::get('/ordonnances', [OrdonnanceController::class, 'index'])->name('ordonnances.index');
    Route::get('/ordonnances/create', [OrdonnanceController::class, 'create'])->name('ordonnances.create');
    Route::post('/ordonnances', [OrdonnanceController::class, 'store'])->name('ordonnances.store');
    Route::get('/ordonnances/{ordonnance}', [OrdonnanceController::class, 'show'])->name('ordonnances.show');
    Route::get('/ordonnances/{ordonnance}/edit', [OrdonnanceController::class, 'edit'])->name('ordonnances.edit');
    Route::put('/ordonnances/{ordonnance}', [OrdonnanceController::class, 'update'])->name('ordonnances.update');
    Route::delete('/ordonnances/{ordonnance}', [OrdonnanceController::class, 'destroy'])->name('ordonnances.destroy');
});
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/medicaments', [MedicamentsController::class, 'index'])
        ->name('medicaments.index');
    
    Route::get('/medicaments/create', [MedicamentsController::class, 'create'])
        ->name('medicaments.create');
    
    Route::post('/medicaments', [MedicamentsController::class, 'store'])
        ->name('medicaments.store');
    
    Route::get('/medicaments/{medicament}', [MedicamentsController::class, 'show'])
        ->name('medicaments.show');
    
    Route::get('/medicaments/{medicament}/edit', [MedicamentsController::class, 'edit'])
        ->name('medicaments.edit');
    
    // Mise à jour d'un médicament
    Route::put('/medicaments/{medicament}', [MedicamentsController::class, 'update'])
        ->name('medicaments.update');
    
    // Suppression d'un médicament
    Route::delete('/medicaments/{medicament}', [MedicamentsController::class, 'destroy'])
        ->name('medicaments.destroy');
});

Route::middleware(['auth', 'verified'])->group(function () {
    
    Route::get('/analyses', [AnalyseController::class, 'index'])
        ->name('analyses.index');
    
    Route::get('/analyses/create', [AnalyseController::class, 'create'])
        ->name('analyses.create');
    
    Route::post('/analyses', [AnalyseController::class, 'store'])
        ->name('analyses.store');
    
    Route::get('/analyses/{analysis}', [AnalyseController::class, 'show'])
        ->name('analyses.show');
    
    Route::get('/analyses/{analysis}/edit', [AnalyseController::class, 'edit'])
        ->name('analyses.edit');
    
    Route::put('/analyses/{analysis}', [AnalyseController::class, 'update'])
        ->name('analyses.update');
    
    Route::delete('/analyses/{analysis}', [AnalyseController::class, 'destroy'])
        ->name('analyses.destroy');
    
    Route::get('/patients/{patient}/analyses', [AnalyseController::class, 'byPatient'])
        ->name('analyses.byPatient');
});

Route::resource('fiche-paiement', FichePaiementController::class)
    ->middleware(['auth', 'verified']);
Route::resource('centre-sante', CentreSanteController::class)
    ->middleware(['auth', 'verified']);
Route::put('/centre-sante/{centreSante}', [CentreSanteController::class, 'update'])->name('centre-sante.update');

Route::resource('professionnel-sante', ProfessionnelSanteController::class)
    ->middleware(['auth', 'verified']);
Route::resource('garde-malade', GardeMaladesController::class)
    ->middleware(['auth', 'verified']);
Route::middleware(['auth', 'role:professional'])->prefix('professional')->group(function () {
    Route::get('/dashboard', fn () => Inertia::render('Professional/Dashboard'))->name('professional.dashboard');
});

Route::middleware(['auth', 'role:patient'])->prefix('patient')->group(function () {
    Route::get('/espace', [PatientController::class, 'index'])->name('patient.space');
    Route::get('/profil', [PatientController::class, 'showProfile'])->name('patient.profile');
    // Ajoutez d'autres routes...
});
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
