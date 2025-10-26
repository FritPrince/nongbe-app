<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
   public function up()
{
    Schema::table('centre_sante', function (Blueprint $table) {
        $table->string('image')->nullable()->after('disponibilite');
        $table->decimal('latitude', 10, 8)->nullable()->after('image');
        $table->decimal('longitude', 11, 8)->nullable()->after('latitude');
    });
}

public function down()
{
    Schema::table('centre_sante', function (Blueprint $table) {
        $table->dropColumn(['image', 'latitude', 'longitude']);
    });
}
};