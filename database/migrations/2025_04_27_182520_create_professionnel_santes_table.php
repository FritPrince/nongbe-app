<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // database/migrations/2024_05_20_create_professionnel_sante_table.php
        Schema::create('professionnel_santes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('centre_sante_id')->nullable()->constrained('centre_sante')->nullOnDelete();
            $table->string('specialite');
            $table->string('numeroLicence')->unique();
            $table->boolean('disponibilite')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('professionnel_santes');
    }
};
