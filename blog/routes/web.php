<?php

use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;


Route::get('/register',[RegisteredUserController::class,'index']);
Route::post('/register',[RegisteredUserController::class,'create'])->name('register');

Route::get('/',[PostController::class,'index'])->name('posts');

Route::get('/posts/create', [PostController::class,'create'])->name('posts.create');
Route::post('/posts', [PostController::class,'store'])->name('posts.store');
// Route::get('/posts', [PostController::class,'store'])->name('posts.store');
Route::get('/posts/{post}', [PostController::class,'show'])->name('posts.show');
Route::get('/posts/{post}/edit', [PostController::class,'edit'])->name('posts.edit');
Route::patch('/posts/{post}', [PostController::class,'update'])->name('posts.update');
Route::delete('/delete-post/{post}', [PostController::class,'destroy'])->name('posts.destroy');