<header class="site-shell site-header">
    {{-- <a href="{{ route('posts') }}" class="wordmark">
        <span class="wordmark-mark" aria-hidden="true">c.</span>
        <span>LE CARNET</span>
    </a>
    <a href="{{ route('posts.create') }}" class="text-link">Écrire un article <span aria-hidden="true">↗</span></a>
    <a href="{{ route('register') }}" class="text-link">S'inscrire <span aria-hidden="true">↗</span></a> --}}

    <div class="navbar shadow-sm">
        <div class="flex-1">
            <a href="{{ route('posts') }}" class="wordmark">
                <span class="wordmark-mark" aria-hidden="true">c.</span>
                <span>LE CARNET</span>
            </a>
        </div>
        <div class="flex-none">
            <a href="{{ route('posts.create') }}" class="text-link">Écrire un article <span
                    aria-hidden="true">↗</span></a>
            <a href="{{ route('register') }}" class="text-link">S'inscrire <span aria-hidden="true">↗</span></a>
        </div>
    </div>
</header>
