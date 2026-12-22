<x-layout>
    @section('title', $document['title'] . ' — Le Carnet')

    <main class="site-shell page-main">
        <article class="info-page legal-page">
            <p class="eyebrow">Informations légales</p>
            <h1 class="display-title">{{ $document['title'] }}</h1>
            <div class="legal-draft" role="note">
                <strong>Document de travail</strong>
                <span>À compléter et à faire valider avant la mise en production. Ce contenu ne constitue pas un avis juridique.</span>
            </div>
            <p class="info-lead">{{ $document['intro'] }}</p>

            @foreach ($document['sections'] as $section)
                <section class="legal-section">
                    <h2>{{ $section['title'] }}</h2>
                    <p>{{ $section['body'] }}</p>
                </section>
            @endforeach

            <a class="text-link info-back-link" href="{{ route('about') }}">À propos et questions fréquentes</a>
        </article>
    </main>
</x-layout>
