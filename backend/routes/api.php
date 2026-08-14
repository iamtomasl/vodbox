<?php

use App\Http\Controllers\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('admin')->group(function () {
    Route::post('/login', [Admin\Auth\AuthenticatedSessionController::class, 'store']);
    Route::post('/forgot-password', [Admin\Auth\PasswordResetLinkController::class, 'store']);
    Route::post('/reset-password', [Admin\Auth\NewPasswordController::class, 'store']);

    Route::middleware('auth:admin')->group(function () {
        Route::post('/logout', [Admin\Auth\AuthenticatedSessionController::class, 'destroy']);
        Route::get('/me', [Admin\ProfileController::class, 'show']);

        Route::prefix('categories')->group(function () {
            Route::get('/', [Admin\CategoryController::class, 'index']);
            Route::post('/', [Admin\CategoryController::class, 'store']);
            Route::put('/{category}', [Admin\CategoryController::class, 'update']);
            Route::delete('/{category}', [Admin\CategoryController::class, 'destroy']);
        });
    });
});
