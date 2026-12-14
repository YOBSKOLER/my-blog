<header class="site-shell site-header" style="background: transparent;">
    <div class="navbar shadow-sm" style="width: 100%; min-height: 76px; display: flex; align-items: center; justify-content: space-between;">
        <div class="flex-1">
            <a href="{{ route('posts') }}" class="wordmark" style="color: var(--ink);">
                <img src="{{ asset('logo-carnet.svg') }}" alt="" width="30" height="30" style="display: block; flex: 0 0 30px;">
                <span>LE CARNET</span>
            </a>
        </div>
        <nav class="flex-none" style="display: flex; align-items: center; gap: 22px;" aria-label="Navigation principale">
            @auth
                <a href="{{ route('posts.create') }}" class="text-link" style="color: var(--muted);">Écrire un article <span aria-hidden="true">↗</span></a>
                <form action="{{ route('logout') }}" method="POST" style="margin: 0;">
                    @csrf
                    <button type="submit" class="text-link" style="border: 0; padding: 0; background: transparent; cursor: pointer; color: var(--muted);">Se déconnecter</button>
                </form>
            @else
                <a href="{{ route('posts.create') }}" class="text-link" style="color: var(--muted);">Écrire un article <span aria-hidden="true">↗</span></a>
                <a href="{{ route('login') }}" class="text-link" style="color: var(--muted);">Se connecter <span aria-hidden="true">↗</span></a>
                <a href="{{ route('register') }}" class="button button-primary" style="min-height: 38px; background: var(--coral); color: #FFFEFA;">S'inscrire</a>
            @endauth
        </nav>
    </div>
</header>
