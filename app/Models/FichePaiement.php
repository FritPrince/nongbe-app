<?php

// app/Models/FichePaiement.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FichePaiement  extends Model
{
    use HasFactory;

    protected $table = 'fiche_paiement';


    protected $fillable = ['patient_id', 'consultation_id', 'datePaiement', 'montantPaye', 'indicateurPayement'];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    public function consultation()
    {
        return $this->belongsTo(Consultation::class);
    }
}