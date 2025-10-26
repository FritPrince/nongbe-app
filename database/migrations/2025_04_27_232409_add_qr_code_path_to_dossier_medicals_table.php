<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('dossier_medicals', function (Blueprint $table) {
            $table->string('qr_code_path')->nullable()->after('patient_id');
        });
    }

    public function down()
    {
        Schema::table('dossier_medicals', function (Blueprint $table) {
            $table->dropColumn('qr_code_path');
        });
    }
};