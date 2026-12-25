<x-layout>

    <main class="site-shell page-main">
        <section class="form-wrap">
            <div class="form-heading">
                <p class="eyebrow">À vous la plume</p>
                <h1 class="display-title">Une idée<br>prend forme.</h1>
            </div>

            <form action="{{ route('posts.store') }}" method="POST" class="form-panel" style="border-radius: 6px; border-color: var(--line); background: #FFFEFA; box-shadow: 0 18px 45px rgb(32 33 31 / 6%);">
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
                    <button type="submit" class="button button-primary" style="background: var(--coral); color: #FFFEFA;">Publier l’article ↗</button>
                </div>
            </form>
        </section>
    </main>

</x-layout>
