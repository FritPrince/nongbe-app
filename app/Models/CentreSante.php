<?php
// app/Models/CentreSante.php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CentreSante extends Model
{
    use HasFactory;
    protected $table = 'centre_sante';

    protected $fillable = ['nom', 'adresse', 'type', 'disponibilite','image','latitude', 'longitude'];

    public function professionnels()
    {
        return $this->hasMany(ProfessionnelSante::class);
    }
}