<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('registers a user through the versioned auth API', function () {
    $response = $this->postJson('/api/v1/auth/register', [
        'name' => 'Ada Lovelace',
        'email' => 'ada@example.com',
        'password' => 'correct-horse-battery',
        'password_confirmation' => 'correct-horse-battery',
    ]);

    $response
        ->assertOk()
        ->assertJsonPath('message', 'Compte créé avec succès.')
        ->assertJsonPath('user.name', 'Ada Lovelace')
        ->assertJsonPath('user.email', 'ada@example.com')
        ->assertJsonMissingPath('user.password');

    $this->assertDatabaseHas('users', ['email' => 'ada@example.com']);
    $this->assertAuthenticated();
});

test('returns the established validation response for invalid registration', function () {
    $this->postJson('/api/v1/auth/register', [
        'name' => '',
        'email' => 'not-an-email',
        'password' => 'short',
        'password_confirmation' => 'different',
    ])
        ->assertUnprocessable()
        ->assertJsonPath('message', 'Les informations du formulaire sont invalides.')
        ->assertJsonValidationErrors(['name', 'email', 'password']);
});

test('keeps the legacy auth endpoint available', function () {
    $this->postJson('/api/auth/register', [
        'name' => 'Ada Lovelace',
        'email' => 'ada@example.com',
        'password' => 'correct-horse-battery',
        'password_confirmation' => 'correct-horse-battery',
    ])
        ->assertOk()
        ->assertJsonPath('user.email', 'ada@example.com');

    $this->assertDatabaseHas('users', ['email' => 'ada@example.com']);
});

test('authenticates a user and exposes only public fields', function () {
    $user = User::factory()->create([
        'email' => 'ada@example.com',
        'password' => 'correct-horse-battery',
    ]);

    $this->postJson('/api/v1/auth/login', [
        'email' => 'ada@example.com',
        'password' => 'correct-horse-battery',
        'remember' => true,
    ])
        ->assertOk()
        ->assertJsonPath('user.id', $user->id)
        ->assertJsonMissingPath('user.password');

    $this->assertAuthenticatedAs($user);
});

test('returns the authenticated user on the current-session endpoint', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->getJson('/api/v1/auth/me')
        ->assertOk()
        ->assertJsonPath('user.id', $user->id);

    $this->getJson('/api/v1/auth/me')
        ->assertOk()
        ->assertJsonPath('user', null);
});
