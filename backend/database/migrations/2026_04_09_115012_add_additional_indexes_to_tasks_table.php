<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->index('created_at');
            $table->index(['status', 'priority'], 'tasks_status_priority_index');
            $table->fullText(['title', 'description'], 'tasks_fulltext_title_description');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('tasks', function (Blueprint $table) {
            $table->dropIndex(['created_at']);
            $table->dropIndex('tasks_status_priority_index');
            $table->dropFullText('tasks_fulltext_title_description');
        });
    }
};
