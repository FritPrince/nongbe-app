<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProfessionnelSante extends Model 
{
    use HasFactory;

    protected $table = 'professionnel_santes'; 

    protected $fillable = [
        'user_id', 
        'centre_sante_id', 
        'specialite', 
        'numeroLicence', 
        'disponibilite'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function centreSante()
{
    return $this->belongsTo(CentreSante::class, 'centre_sante_id')
        ->withDefault(); // Retourne un modèle vide si null
}

    public function consultations()
    {
        return $this->hasMany(Consultation::class, 'professionnel_sante_id'); // Spécifiez la clé étrangère
    }
}