<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Socialite\Contracts\Provider;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User as SocialiteUser;
use Mockery;
use Tests\TestCase;

class SocialAuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_authentication_forms_show_google_and_apple_options(): void
    {
        $this->get(route('login'))
            ->assertOk()
            ->assertSee('Continuer avec Google')
            ->assertSee('Continuer avec Apple')
            ->assertSee('ou avec votre adresse e-mail');

        $this->get(route('register'))
            ->assertOk()
            ->assertSee('Continuer avec Google')
            ->assertSee('Continuer avec Apple');
    }

    public function test_google_callback_creates_a_verified_social_account_and_signs_in(): void
    {
        $this->configureGoogle();
        $this->mockGoogleUser([
            'id' => 'google-user-123',
            'name' => 'Ada Lovelace',
            'email' => 'Ada@example.com',
            'email_verified' => true,
        ]);

        $this->get(route('auth.social.callback', ['provider' => 'google']))
            ->assertRedirect(route('posts'));

        $this->assertAuthenticated();

        $user = User::query()->where('email', 'ada@example.com')->firstOrFail();

        $this->assertNotNull($user->email_verified_at);
        $this->assertDatabaseHas('social_accounts', [
            'user_id' => $user->id,
            'provider' => 'google',
            'provider_user_id' => 'google-user-123',
        ]);
    }

    public function test_google_callback_links_only_a_verified_email_to_an_existing_account(): void
    {
        $this->configureGoogle();
        $user = User::factory()->create(['email' => 'ada@example.com']);
        $this->mockGoogleUser([
            'id' => 'google-user-456',
            'name' => 'Ada Lovelace',
            'email' => 'ada@example.com',
            'email_verified' => true,
        ]);

        $this->get(route('auth.social.callback', ['provider' => 'google']))
            ->assertRedirect(route('posts'));

        $this->assertAuthenticatedAs($user);

        $this->assertDatabaseHas('social_accounts', [
            'user_id' => $user->id,
            'provider' => 'google',
            'provider_user_id' => 'google-user-456',
        ]);
    }

    public function test_google_callback_rejects_an_unverified_email(): void
    {
        $this->configureGoogle();
        $this->mockGoogleUser([
            'id' => 'google-user-789',
            'name' => 'Ada Lovelace',
            'email' => 'ada@example.com',
            'email_verified' => false,
        ]);

        $this->get(route('auth.social.callback', ['provider' => 'google']))
            ->assertRedirect(route('login'))
            ->assertSessionHasErrors('social');

        $this->assertGuest();
        $this->assertDatabaseCount('users', 0);
        $this->assertDatabaseCount('social_accounts', 0);
    }

    public function test_social_redirect_explains_when_a_provider_is_not_configured(): void
    {
        config(['services.google.client_id' => null, 'services.google.client_secret' => null]);

        $this->from(route('register'))
            ->get(route('auth.social.redirect', ['provider' => 'google']))
            ->assertRedirect(route('register'))
            ->assertSessionHasErrors('social');
    }

    private function configureGoogle(): void
    {
        config([
            'services.google.client_id' => 'test-client-id',
            'services.google.client_secret' => 'test-client-secret',
            'services.google.redirect' => 'https://example.test/auth/google/callback',
        ]);
    }

    private function mockGoogleUser(array $attributes): void
    {
        $provider = Mockery::mock(Provider::class);
        $provider->shouldReceive('user')
            ->once()
            ->andReturn(SocialiteUser::fake($attributes));

        Socialite::shouldReceive('driver')
            ->once()
            ->with('google')
            ->andReturn($provider);
    }
}
