<?php

use App\Http\Controllers\TaskController;
use Illuminate\Support\Facades\Route;

Route::middleware('log.requests')->group(function () {
    Route::get('/tasks/stats', [TaskController::class, 'stats']);
    Route::apiResource('tasks', TaskController::class);
});
