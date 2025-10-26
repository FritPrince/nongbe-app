<?php

// app/Models/GardeMalades.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

// app/Models/GardeMalade.php
class GardeMalade extends Model
{

    use HasFactory;
    protected $table = 'garde_malades';

    protected $fillable = ['user_id', 'besoinSpecifiques'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function patients()
{
    return $this->belongsToMany(Patient::class, 'garde_patients', 'garde_malade_id', 'patient_id')
        ->using(GardePatient::class)
        ->withTimestamps();
}
}