<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f5f3ed">
    <title>Nouvel article - Le Carnet</title>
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
        <section class="form-wrap">
            <div class="form-heading">
                <p class="eyebrow">À vous la plume</p>
                <h1 class="display-title">Une idée<br>prend forme.</h1>
            </div>

            <form action="{{ route('posts.store') }}" method="POST" class="form-panel">
                @csrf
                <label class="field">
                    <span class="field-label">Titre</span>
                    <input type="text" name="title" class="field-input" value="{{ old('title') }}"
                        placeholder="Le titre de votre article" required>
                    @error('title')
                        <span class="field-error">{{ $message }}</span>
                    @enderror
                </label>

                <label class="field">
                    <span class="field-label">Votre texte</span>
                    <textarea name="content" class="field-input" placeholder="Commencez à écrire…" required>{{ old('content') }}</textarea>
                    @error('content')
                        <span class="field-error">{{ $message }}</span>
                    @enderror
                </label>

                <div class="form-actions">
                    <a href="{{ route('posts') }}" class="text-link">Annuler</a>
                    <button type="submit" class="button button-primary">Publier l’article ↗</button>
                </div>
            </form>
        </section>
    </main>
</body>

</html>
