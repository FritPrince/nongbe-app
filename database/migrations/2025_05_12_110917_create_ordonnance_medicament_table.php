<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('ordonnance_medicament', function (Blueprint $table) {
            $table->id();
            
            // Assurez-vous que ces noms correspondent exactement
            $table->foreignId('ordonnance_id')
                  ->constrained('ordonnance') // Notez le pluriel
                  ->onDelete('cascade');
                  
            $table->foreignId('medicament_id')
                  ->constrained('medicaments') // Notez le pluriel
                  ->onDelete('cascade');
            
            $table->string('posologie');
            $table->string('duree');
            $table->timestamps();
            
            // Optionnel : empêcher les doublons
            $table->unique(['ordonnance_id', 'medicament_id']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('ordonnance_medicament');
    }
};