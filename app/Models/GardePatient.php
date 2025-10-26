<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\Pivot;
use Illuminate\Database\Eloquent\Factories\HasFactory;


class GardePatient extends Pivot
{
    use HasFactory;
    protected $table = 'garde_patients';
}