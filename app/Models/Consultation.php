<?php

// app/Models/Consultation.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Consultation extends Model
{
    use HasFactory;

    protected $table = 'consultation';


    protected $fillable = ['patient_id', 'professionnel_sante_id', 'motifs', 'notes'];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    public function professionnelSante()
{
    return $this->belongsTo(ProfessionnelSante::class, 'professionnel_sante_id');
}


public function ordonnance()
{
    return $this->hasOne(Ordonnance::class);
}


    public function fichePaiement()
    {
        return $this->hasOne(FichePaiement ::class);
    }
}