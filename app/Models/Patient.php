<?php

// app/Models/Patient.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Patient extends Model
{
    use HasFactory;

    protected $table = 'patients';


    protected $fillable = ['user_id', 'groupeSanguin', 'allergies', 'antecedents', 'contactProche'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function dossierMedical()
    {
        return $this->hasOne(Dossier_medical::class);
    }

    public function analyses()
    {
        return $this->hasMany(Analyse::class);
    }

    public function consultations()
    {
        return $this->hasMany(Consultation::class);
    }

    public function fichesPaiement()
    {
        return $this->hasMany(FichePaiement ::class);
    }

    public function gardeMalades()
    {
        return $this->belongsToMany(GardeMalade::class, 'garde_patients', 'patient_id', 'garde_malades_id')
            ->using(GardePatient::class)
            ->withTimestamps();
    }
}