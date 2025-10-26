<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Prescription extends Model
{
    use HasFactory;

    protected $table = 'prescription';

    protected $fillable = ['ordonnance_id', 'indications', 'periode'];

    public function ordonnance()
    {
        return $this->belongsTo(Ordonnance::class);
    }

    public function medicaments()
    {
        return $this->belongsToMany(Medicaments::class, 'prescription_medicament')
                    ->withTimestamps();
    }
}