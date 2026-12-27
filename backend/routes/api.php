<?php

use Illuminate\Support\Facades\Route;

Route::prefix('v1')->name('api.v1.')->group(function (): void {
    Route::prefix('auth')->name('auth.')->middleware('web')->group(__DIR__.'/api/v1/auth.php');
});

Route::prefix('auth')->name('api.auth.')->middleware('web')->group(__DIR__.'/api/legacy/auth.php');
