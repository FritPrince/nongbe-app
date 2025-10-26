<?php

// app/Models/DossierMedical.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Dossier_medical extends Model
{
    use HasFactory;

    protected $table = 'dossier_medicals';


    protected $fillable = ['patient_id', 'qr_code_path'];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    public function getQrCodeUrlAttribute()
    {
        return $this->qr_code_path ? Storage::url($this->qr_code_path) : null;
    }
}