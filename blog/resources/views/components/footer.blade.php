<footer class="site-footer">
    <div class="site-shell footer-shell">
        <div class="footer-main">
            <a class="footer-wordmark" href="{{ route('posts') }}" aria-label="Le Carnet — accueil">
                <img src="{{ asset('le-carnet-monogram.svg') }}" alt="" width="36" height="36">
            </a>

            <nav class="footer-navigation" aria-label="Liens de pied de page">
                <div class="footer-link-group">
                    <h2>Le Carnet</h2>
                    <a href="{{ route('about') }}">À propos</a>
                    <a href="{{ route('posts') }}">Tous les articles</a>
                    <a href="{{ route('posts.create') }}">Écrire un article</a>
                </div>

                <div class="footer-link-group">
                    <h2>Confidentialité et conditions</h2>
                    <a href="{{ route('legal.show', 'confidentialite') }}">Politique de confidentialité</a>
                    <a href="{{ route('legal.show', 'conditions-generales') }}">Conditions générales d’utilisation</a>
                    <a href="{{ route('legal.show', 'conditions-pages') }}">Conditions des pages</a>
                    <a href="{{ route('legal.show', 'cookies') }}">Politique relative aux cookies</a>
                    <a href="{{ route('legal.show', 'copyright') }}">Politique de copyright</a>
                </div>
            </nav>
        </div>

        <div class="footer-bottom">
            <span>© {{ date('Y') }} Le Carnet</span>
            <span>Fait pour partager des idées et des expériences.</span>
        </div>
    </div>
</footer>
