<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#f5f3ed">
    <title>Modifier l’article - Le Carnet</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>

<body>
    <header class="site-shell site-header">
        <a href="{{ route('posts') }}" class="wordmark">
            <span class="wordmark-mark" aria-hidden="true">c.</span>
            <span>LE CARNET</span>
        </a>
        <a href="{{ route('posts.show', $posts) }}" class="text-link">← Retour à l’article</a>
    </header>

    <main class="site-shell page-main">
        <section class="form-wrap">
            <div class="form-heading">
                <p class="eyebrow">Reprendre le fil</p>
                <h1 class="display-title">Modifier<br>votre article.</h1>
            </div>

            <form action="{{ route('posts.update', $posts) }}" method="POST" class="form-panel">
                @csrf
                @method('PATCH')
                <label class="field">
                    <span class="field-label">Titre</span>
                    <input type="text" name="title" class="field-input" value="{{ old('title', $posts->title) }}"
                        required>
                    @error('title')
                        <span class="field-error">{{ $message }}</span>
                    @enderror
                </label>

                <label class="field">
                    <span class="field-label">Votre texte</span>
                    <textarea name="content" class="field-input" required>{{ old('content', $posts->content) }}</textarea>
                    @error('content')
                        <span class="field-error">{{ $message }}</span>
                    @enderror
                </label>

                <div class="form-actions">
                    <button type="submit" form="delete-form" class="button button-danger">Supprimer</button>
                    <div class="action-group">
                        <a href="{{ route('posts.show', $posts) }}" class="button button-secondary">Annuler</a>
                        <button type="submit" class="button button-primary">Enregistrer les changements</button>
                    </div>
                </div>
            </form>

            <form action="{{ route('posts.destroy', $posts) }}" id="delete-form" method="POST">
                @csrf
                @method('DELETE')
            </form>
        </section>
    </main>
</body>

</html>
