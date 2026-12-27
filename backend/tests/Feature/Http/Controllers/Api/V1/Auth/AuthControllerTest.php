<?php

namespace Tests\Feature\Http\Controllers\Api\V1\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthControllerTest extends TestCase
{
    use RefreshDatabase;

    public function test_registers_a_user_through_the_versioned_auth_api(): void
    {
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
    }

    public function test_returns_the_established_validation_response_for_invalid_registration(): void
    {
        $this->postJson('/api/v1/auth/register', [
            'name' => '',
            'email' => 'not-an-email',
            'password' => 'short',
            'password_confirmation' => 'different',
        ])
            ->assertUnprocessable()
            ->assertJsonPath('message', 'Les informations du formulaire sont invalides.')
            ->assertJsonValidationErrors(['name', 'email', 'password']);
    }

    public function test_keeps_the_legacy_auth_endpoint_available(): void
    {
        $this->postJson('/api/auth/register', [
            'name' => 'Ada Lovelace',
            'email' => 'ada@example.com',
            'password' => 'correct-horse-battery',
            'password_confirmation' => 'correct-horse-battery',
        ])
            ->assertOk()
            ->assertJsonPath('user.email', 'ada@example.com');

        $this->assertDatabaseHas('users', ['email' => 'ada@example.com']);
    }

    public function test_authenticates_a_user_and_exposes_only_public_fields(): void
    {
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
    }

    public function test_returns_the_authenticated_user_on_the_current_session_endpoint(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->getJson('/api/v1/auth/me')
            ->assertOk()
            ->assertJsonPath('user.id', $user->id);
    }

    public function test_returns_null_for_a_guest_on_the_current_session_endpoint(): void
    {
        $this->getJson('/api/v1/auth/me')
            ->assertOk()
            ->assertJsonPath('user', null);
    }
}
