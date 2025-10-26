<?php
// app/Models/Analyse.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Analyse extends Model
{
    use HasFactory;

    protected $table = 'analyses';


    protected $fillable = ['patient_id', 'description', 'resultat'];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }
}