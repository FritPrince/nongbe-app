<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Medicament extends Model // Changé au singulier
{
    use HasFactory;

    protected $table = 'medicaments'; // Gardez le pluriel ici car c'est le nom de la table

    protected $fillable = ['nom', 'dosage'];

    public function ordonnances()
{
    return $this->belongsToMany(Ordonnance::class, 'ordonnance_medicament')
                ->withPivot('posologie', 'duree')
                ->withTimestamps();
}
}