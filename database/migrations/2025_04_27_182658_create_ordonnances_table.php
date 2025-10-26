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
        // database/migrations/2024_05_20_create_ordonnance_table.php
        Schema::create('ordonnance', function (Blueprint $table) {
            $table->id();
            $table->foreignId('consultation_id')->constrained('consultation')->onDelete('cascade');
            $table->boolean('renouvelable')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ordonnances');
    }
};
