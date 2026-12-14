<x-layout>

    <main class="site-shell page-main">
        <section class="form-wrap">
            <div class="form-heading">
                <p class="eyebrow">Reprendre le fil</p>
                <h1 class="display-title">Modifier<br>votre article.</h1>
            </div>

            <form action="{{ route('posts.update', $posts) }}" method="POST" class="form-panel" style="border-radius: 6px; border-color: var(--line); background: #FFFEFA; box-shadow: 0 18px 45px rgb(32 33 31 / 6%);">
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
                        <button type="submit" class="button button-primary" style="background: var(--coral); color: #FFFEFA;">Enregistrer les changements</button>
                    </div>
                </div>
            </form>

            <form action="{{ route('posts.destroy', $posts) }}" id="delete-form" method="POST">
                @csrf
                @method('DELETE')
            </form>
        </section>
    </main>
</x-layout>
