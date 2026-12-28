<?php

namespace Tests\Feature\Http\Controllers\Api\V1\Auth;

use App\Models\User;
use App\Notifications\Auth\ResetPasswordNotification;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Notification;
use Illuminate\Support\Facades\Password;
use Tests\TestCase;

class AuthControllerTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withHeader('Origin', 'http://localhost:3000');
    }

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
            ->assertUnauthorized();
    }

    public function test_initializes_a_sanctum_csrf_cookie_for_the_frontend_origin(): void
    {
        $this->get('/sanctum/csrf-cookie')
            ->assertNoContent()
            ->assertCookie('XSRF-TOKEN');
    }

    public function test_logout_requires_authentication_and_invalidates_the_session(): void
    {
        $user = User::factory()->create();

        $this->postJson('/api/v1/auth/logout')
            ->assertUnauthorized();

        $this->actingAs($user, 'web')
            ->postJson('/api/v1/auth/logout')
            ->assertOk()
            ->assertJsonPath('message', 'Déconnexion réussie.');

        $this->assertGuest('web');
    }

    public function test_forgot_password_sends_a_single_use_link_to_the_configured_frontend(): void
    {
        Notification::fake();

        $user = User::factory()->create(['email' => 'ada@example.com']);

        $response = $this->postJson('/api/v1/auth/forgot-password', [
            'email' => $user->email,
        ]);

        $response
            ->assertOk()
            ->assertJsonPath(
                'message',
                'Si un compte correspond à cette adresse, un lien de réinitialisation sera envoyé.',
            );

        Notification::assertSentTo(
            $user,
            ResetPasswordNotification::class,
            function (ResetPasswordNotification $notification) use ($user): bool {
                $url = $notification->toMail($user)->actionUrl;

                return str_starts_with($url, 'http://localhost:3000/reset-password#')
                    && str_contains($url, 'token=')
                    && str_contains($url, 'email=ada%40example.com')
                    && ! str_contains($url, '?');
            },
        );
    }

    public function test_forgot_password_does_not_disclose_unknown_email_addresses(): void
    {
        Notification::fake();

        $response = $this->postJson('/api/v1/auth/forgot-password', [
            'email' => 'unknown@example.com',
        ]);

        $response
            ->assertOk()
            ->assertJsonPath(
                'message',
                'Si un compte correspond à cette adresse, un lien de réinitialisation sera envoyé.',
            );

        Notification::assertNothingSent();
    }

    public function test_reset_password_uses_the_single_use_token_and_revokes_remembered_sessions(): void
    {
        config(['session.driver' => 'database']);

        $user = User::factory()->create();
        $oldRememberToken = $user->remember_token;
        $token = Password::createToken($user);

        DB::table('sessions')->insert([
            'id' => 'existing-session',
            'user_id' => $user->id,
            'ip_address' => '127.0.0.1',
            'user_agent' => 'test',
            'payload' => '',
            'last_activity' => time(),
        ]);

        $this->postJson('/api/v1/auth/reset-password', [
            'token' => $token,
            'email' => $user->email,
            'password' => 'a-new-secure-password',
            'password_confirmation' => 'a-new-secure-password',
        ])
            ->assertOk()
            ->assertJsonPath(
                'message',
                'Votre mot de passe a été réinitialisé. Vous pouvez maintenant vous connecter.',
            );

        $user->refresh();

        $this->assertTrue(Hash::check('a-new-secure-password', $user->password));
        $this->assertNotSame($oldRememberToken, $user->remember_token);
        $this->assertDatabaseMissing('password_reset_tokens', ['email' => $user->email]);
        $this->assertDatabaseMissing('sessions', ['id' => 'existing-session']);

        $this->postJson('/api/v1/auth/reset-password', [
            'token' => $token,
            'email' => $user->email,
            'password' => 'another-secure-password',
            'password_confirmation' => 'another-secure-password',
        ])->assertUnprocessable();
    }

    public function test_reset_password_rejects_an_expired_or_invalid_token_without_changing_the_password(): void
    {
        $user = User::factory()->create([
            'password' => 'the-original-password',
        ]);
        $oldPassword = $user->password;

        $this->postJson('/api/v1/auth/reset-password', [
            'token' => 'invalid-token',
            'email' => $user->email,
            'password' => 'a-new-secure-password',
            'password_confirmation' => 'a-new-secure-password',
        ])
            ->assertUnprocessable()
            ->assertJsonPath(
                'message',
                'Ce lien de réinitialisation est invalide ou a expiré. Demandez-en un nouveau.',
            );

        $this->assertSame($oldPassword, $user->fresh()->password);
    }
}
