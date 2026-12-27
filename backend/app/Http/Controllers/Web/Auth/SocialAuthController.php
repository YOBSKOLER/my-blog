<?php

namespace App\Http\Controllers\Web\Auth;

use App\Http\Controllers\Controller;
use App\Models\SocialAccount;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\InvalidStateException;
use SocialiteProviders\Apple\Provider as AppleProvider;

class SocialAuthController extends Controller
{
    public function redirect(string $provider): RedirectResponse
    {
        if (! $this->isConfigured($provider)) {
            $frontendUrl = rtrim((string) env('FRONTEND_URL', 'http://localhost:3000'), '/');

            return redirect()->away(
                $frontendUrl.'/login?error='.rawurlencode('Ce mode de connexion n’est pas encore configuré.')
            );
        }

        if ($provider === 'apple') {
            /** @var AppleProvider $appleProvider */
            $appleProvider = Socialite::driver('apple');

            return $appleProvider
                ->stateless()
                ->cookieNonce()
                ->redirect();
        }

        return Socialite::driver('google')->redirect();
    }

    public function callback(Request $request, string $provider): RedirectResponse
    {
        if ($request->filled('error')) {
            return $this->loginError('La connexion avec ce fournisseur a été annulée.');
        }

        if (! $this->isConfigured($provider)) {
            return $this->loginError('Ce mode de connexion n’est pas encore configuré.');
        }

        try {
            if ($provider === 'apple') {
                /** @var AppleProvider $appleProvider */
                $appleProvider = Socialite::driver('apple');
                $socialUser = $appleProvider->stateless()->cookieNonce()->user();
            } else {
                $socialUser = Socialite::driver('google')->user();
            }
        } catch (InvalidStateException) {
            return $this->loginError('La demande de connexion a expiré. Veuillez réessayer.');
        }

        $providerId = trim((string) $socialUser->getId());

        if ($providerId === '') {
            return $this->loginError('Le fournisseur n’a pas renvoyé un identifiant valide.');
        }

        $rawUser = [];

        if (method_exists($socialUser, 'getRaw')) {
            $rawUser = (array) call_user_func([$socialUser, 'getRaw']);
        } elseif (method_exists($socialUser, 'getOriginal')) {
            $rawUser = (array) call_user_func([$socialUser, 'getOriginal']);
        }

        $verifiedClaim = $rawUser['email_verified'] ?? $rawUser['verified_email'] ?? ($provider === 'apple');
        $emailIsVerified = filter_var($verifiedClaim, FILTER_VALIDATE_BOOLEAN);
        $email = Str::lower(trim((string) $socialUser->getEmail()));

        $user = DB::transaction(function () use ($provider, $providerId, $socialUser, $email, $emailIsVerified): ?User {
            $account = SocialAccount::query()
                ->where('provider', $provider)
                ->where('provider_user_id', $providerId)
                ->first();

            if ($account) {
                return $account->user;
            }

            if (! $emailIsVerified || ! filter_var($email, FILTER_VALIDATE_EMAIL)) {
                return null;
            }

            $user = User::query()->where('email', $email)->first();
            $name = trim((string) $socialUser->getName());

            if (! $user) {
                $name = $name !== ''
                    ? $name
                    : Str::title(str_replace(['.', '_', '-'], ' ', Str::before($email, '@')));

                $user = User::query()->create([
                    'name' => $name,
                    'email' => $email,
                    'password' => Hash::make(Str::random(64)),
                ]);
                $user->forceFill(['email_verified_at' => now()])->save();
            } elseif (! $user->email_verified_at) {
                $user->forceFill(['email_verified_at' => now()])->save();
            }

            $user->socialAccounts()->create([
                'provider' => $provider,
                'provider_user_id' => $providerId,
            ]);

            return $user;
        });

        if (! $user) {
            return $this->loginError('Impossible de vérifier l’adresse e-mail fournie par ce compte.');
        }

        Auth::login($user);
        $request->session()->regenerate();

        $frontendUrl = rtrim((string) env('FRONTEND_URL', 'http://localhost:3000'), '/');

        return redirect()->away($frontendUrl);
    }

    private function isConfigured(string $provider): bool
    {
        $configuration = config("services.{$provider}");

        if (! \is_array($configuration) || blank($configuration['client_id'] ?? null) || blank($configuration['redirect'] ?? null)) {
            return false;
        }

        if ($provider === 'google') {
            return filled($configuration['client_secret'] ?? null);
        }

        return filled($configuration['client_secret'] ?? null)
            || filled($configuration['team_id'] ?? null)
            && filled($configuration['key_id'] ?? null)
            && filled($configuration['private_key'] ?? null);
    }

    private function loginError(string $message): RedirectResponse
    {
        $frontendUrl = rtrim((string) env('FRONTEND_URL', 'http://localhost:3000'), '/');

        return redirect()->away($frontendUrl.'/login?error='.rawurlencode($message));
    }
}
