<footer class="site-footer">
    <div class="site-shell footer-shell">
        <div class="footer-main">
            <a href="{{ route('posts') }}" class="header-logo" aria-label="Le Carnet — accueil">
                <img src="{{ rtrim(config('app.frontend_url'), '/') }}/le-carnet-lockup.svg" alt="" width="397" height="130">
            </a>

            <nav class="footer-navigation" aria-label="Liens de pied de page">
                <div class="footer-link-group">
                    <h2>Le Carnet</h2>
                    <a href="{{ route('about') }}">À propos</a>
                    <a href="{{ route('posts') }}">Tous les articles</a>
                    <a href="{{ route('posts.create') }}">Écrire un article</a>
                </div>

            </nav>
        </div>

        <div class="footer-bottom">
            <span>© {{ date('Y') }} Le Carnet</span>
            <span>Fait pour partager des idées et des expériences.</span>
        </div>
    </div>
</footer>
