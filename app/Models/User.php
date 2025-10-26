<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name', // Assurez-vous d'avoir 'name' et pas seulement 'nom' et 'prenom'
        'email', 
        'password', // Important pour la création
        'telephone', 
        'adresse',
        'dateNaissance', 
        'sexe', 
        'role'
    ];

    public function gardeMalade()
    {
        return $this->hasOne(GardeMalade::class);
    }

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    public function patient()
    {
        return $this->hasOne(Patient::class);
    }

    public function professionnelSante()
    {
        return $this->hasOne(ProfessionnelSante::class);
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
