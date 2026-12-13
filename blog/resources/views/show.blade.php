<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f5f3ed">
    <title>{{ $posts->title }} - Le Carnet</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>

<body>
    <header class="site-shell site-header">
        <a href="{{ route('posts') }}" class="wordmark">
            <span class="wordmark-mark" aria-hidden="true">c.</span>
            <span>LE CARNET</span>
        </a>
        <a href="{{ route('posts') }}" class="text-link">← Tous les articles</a>
    </header>

    <main class="site-shell page-main">
        <article class="article-wrap">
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
                <a href="{{ route('posts.edit', $posts) }}" class="button button-primary">Modifier l’article</a>
            </div>
        </article>
    </main>
</body>

</html>
