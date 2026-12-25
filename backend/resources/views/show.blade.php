<x-layout>

    <main class="site-shell page-main">
        <article class="article-wrap" style="color: var(--ink);">
            <div class="article-meta">
                <span class="meta-dot" aria-hidden="true"></span>
                <span>Dans le carnet</span>
                <span aria-hidden="true">·</span>
                <span>Lecture libre</span>
            </div>
            <h1 class="article-title">{{ $posts->title }}</h1>
            <div class="article-content">{{ $posts->content }}</div>
            <div class="article-actions">
                <a href="{{ route('posts') }}" class="button button-secondary">← Tous les articles</a>
                <a href="{{ route('posts.edit', $posts) }}" class="button button-primary" style="background: var(--coral); color: #FFFEFA;">Modifier l’article</a>
            </div>
        </article>
    </main>
</x-layout>
