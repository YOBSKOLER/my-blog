<div style="display: grid; gap: 10px;" aria-label="Connexion avec un fournisseur externe">
    <a href="{{ route('auth.social.redirect', ['provider' => 'google']) }}" class="auth-provider-button">
        <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v2.79h3.87c2.27-2.09 3.57-5.17 3.57-8.43Z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.96-1.08 7.95-2.93l-3.87-2.99c-1.08.72-2.46 1.14-4.08 1.14-3.13 0-5.78-2.11-6.73-4.95H1.27v3.08A12 12 0 0 0 12 24Z"/>
            <path fill="#FBBC05" d="M5.27 14.27a7.2 7.2 0 0 1 0-4.54V6.65H1.27a12 12 0 0 0 0 10.7l4-3.08Z"/>
            <path fill="#EA4335" d="M12 4.78c1.77 0 3.36.61 4.61 1.82l3.45-3.45C17.95 1.17 15.24 0 12 0A12 12 0 0 0 1.27 6.65l4 3.08C6.22 6.89 8.87 4.78 12 4.78Z"/>
        </svg>
        <span>Continuer avec Google</span>
    </a>

    <a href="{{ route('auth.social.redirect', ['provider' => 'apple']) }}" class="auth-provider-button">
        <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24">
            <path fill="currentColor" d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.63-2.2.45-3.06-.35C2.77 15.9 3.42 8.53 8.91 8.26c1.33.07 2.26.74 3.05.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.98-2.36 4.14zM12.03 8.19c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.51-3.74 4.25z"/>
        </svg>
        <span>Continuer avec Apple</span>
    </a>
</div>

<div role="separator" aria-label="ou continuer avec votre adresse e-mail"
    style="display: flex; align-items: center; gap: 14px; color: var(--muted); font-size: 12px; text-align: center;">
    <span aria-hidden="true" style="height: 1px; flex: 1; background: var(--line);"></span>
    <span>ou avec votre adresse e-mail</span>
    <span aria-hidden="true" style="height: 1px; flex: 1; background: var(--line);"></span>
</div>

<style>
    .auth-provider-button {
        display: flex;
        min-height: 48px;
        align-items: center;
        justify-content: center;
        gap: 12px;
        border: 1px solid #d6d5cd;
        border-radius: 5px;
        color: #20211f;
        background: #fffefa;
        font-size: 14px;
        font-weight: 600;
        transition: border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease;
    }

    .auth-provider-button:hover {
        border-color: #aaa99f;
        background: #f9f8f3;
    }

    .auth-provider-button:focus-visible {
        outline: 3px solid rgb(85 112 90 / 35%);
        outline-offset: 2px;
    }
</style>
