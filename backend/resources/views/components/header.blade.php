<header class="site-shell site-header"
    style="min-height: 84px; border-bottom: 1px solid var(--line); background: transparent;">
    <div
        style="width: 100%; min-height: 84px; display: flex; align-items: center; justify-content: space-between; gap: 24px;">
        <a href="{{ route('posts') }}" class="header-logo" aria-label="Le Carnet — accueil">
            <img src="{{ asset('le-carnet-lockup.svg') }}" alt="" width="397" height="130">
        </a>

        <nav class="header-nav"
            style="display: flex; align-items: center; justify-content: flex-end; gap: 22px; min-width: 0;"
            aria-label="Navigation principale">
            @auth
                <a href="{{ route('posts.create') }}" class="text-link"
                    style="color: var(--muted); white-space: nowrap;">Écrire un article <span
                        aria-hidden="true">↗</span></a>
            @else
                <a href="{{ rtrim(env('FRONTEND_URL', 'http://localhost:3000'), '/') }}/login" class="text-link"
                    style="color: var(--muted); white-space: nowrap;">Se connecter</a>
                <a href="{{ rtrim(env('FRONTEND_URL', 'http://localhost:3000'), '/') }}/register" class="button button-primary"
                    style="min-height: 42px; padding-inline: 18px; background: var(--coral); color: #FFFEFA; border-radius: 4px; box-shadow: 0 8px 20px rgb(196 79 56 / 12%); white-space: nowrap;">
                    S'inscrire
                </a>
            @endauth
        </nav>
    </div>
</header>
