<?php

// app/Models/Ordonnance.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

class Ordonnance extends Model
{
    use HasFactory;

    protected $table = 'ordonnance';


    protected $fillable = ['consultation_id', 'renouvelable'];

    public function consultation()
    {
        return $this->belongsTo(Consultation::class);
    }

public function medicaments()
{
    return $this->belongsToMany(Medicament::class, 'ordonnance_medicament')
                ->withPivot('posologie', 'duree')
                ->withTimestamps();
}

    public function prescription()
    {
        return $this->hasOne(Prescription::class);
    }
}