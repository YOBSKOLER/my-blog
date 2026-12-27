<x-layout>
    @section('title', 'À propos — Le Carnet')

    <main class="site-shell page-main">
        <article class="info-page">
            <img class="about-logo" src="{{ rtrim(config('app.frontend_url'), '/') }}/le-carnet-lockup.svg" alt="Le Carnet" width="397" height="130">
            <p class="eyebrow">Le Carnet</p>
            <h1 class="display-title">Un espace pour les idées et les expériences.</h1>
            <p class="info-lead">Le Carnet est un projet personnel qui évolue vers un espace où chacun pourra partager son parcours, ses projets et ses réflexions, puis découvrir ceux des autres.</p>

            <section class="faq-section" aria-labelledby="faq-title">
                <p class="eyebrow">Besoin d’aide ?</p>
                <h2 id="faq-title">Questions fréquentes</h2>

                <details class="faq-item">
                    <summary>Comment publier un article ?</summary>
                    <p>Choisissez « Écrire un article » dans le menu, ajoutez un titre et votre texte, puis publiez-le.</p>
                </details>

                <details class="faq-item">
                    <summary>Dois-je créer un compte pour lire les articles ?</summary>
                    <p>Les articles actuellement publiés sont consultables depuis la page d’accueil. La création d’un compte est disponible pour rejoindre le Carnet.</p>
                </details>

                <details class="faq-item">
                    <summary>Comment contacter l’équipe du Carnet ?</summary>
                    <p>Les coordonnées de contact seront ajoutées ici avant l’ouverture publique du service.</p>
                </details>
            </section>
        </article>
    </main>
</x-layout>
