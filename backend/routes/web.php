<?php

use App\Http\Controllers\Web\Auth\SocialAuthController;
use App\Http\Controllers\Web\Posts\PostController;
use Illuminate\Support\Facades\Route;

Route::get('/auth/{provider}/redirect', [SocialAuthController::class, 'redirect'])
    ->whereIn('provider', ['google', 'apple'])
    ->name('auth.social.redirect');
Route::match(['get', 'post'], '/auth/{provider}/callback', [SocialAuthController::class, 'callback'])
    ->whereIn('provider', ['google', 'apple'])
    ->name('auth.social.callback');

Route::view('/a-propos', 'about')->name('about');

Route::get('/', [PostController::class, 'index'])->name('posts');

Route::get('/posts/create', [PostController::class, 'create'])->name('posts.create');
Route::post('/posts', [PostController::class, 'store'])->name('posts.store');
// Route::get('/posts', [PostController::class,'store'])->name('posts.store');
Route::get('/posts/{post}', [PostController::class, 'show'])->name('posts.show');
Route::get('/posts/{post}/edit', [PostController::class, 'edit'])->name('posts.edit');
Route::patch('/posts/{post}', [PostController::class, 'update'])->name('posts.update');
Route::delete('/delete-post/{post}', [PostController::class, 'destroy'])->name('posts.destroy');
