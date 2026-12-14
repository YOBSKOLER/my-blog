<x-layout>

    <main class="site-shell page-main" style="max-width: 1080px;">
        <section class="page-intro" style="margin-bottom: 42px;">
            <div>
                <p class="eyebrow">Notes, idées & histoires</p>
                <h1 class="display-title">Le journal<br>des choses vécues.</h1>
                <p class="intro-copy">Un endroit pour poser les idées et les retrouver.</p>
            </div>
            <a href="{{ route('posts.create') }}" class="button button-primary" style="background: var(--coral); color: #FFFEFA; box-shadow: 0 8px 20px rgb(196 79 56 / 14%);">
                <span aria-hidden="true">＋</span> Nouvel article
            </a>
        </section>

        <section aria-label="Liste des articles">
            @if ($posts->isEmpty())
                <div class="empty-state" style="border-color: var(--line); color: var(--muted); background: #FFFEFA;">
                    Aucun article pour le moment. Le premier n’attend que vous.
                </div>
            @else
                <div class="post-grid" style="gap: 16px;">
                    @foreach ($posts as $post)
                        <a href="{{ route('posts.show', $post) }}" class="post-card" style="border-color: var(--line); background: #FFFEFA;">
                            <span class="post-number">{{ str_pad($loop->iteration, 2, '0', STR_PAD_LEFT) }}</span>
                            <h2 class="post-title">{{ $post->title }}</h2>
                            <span class="post-excerpt">{{ $post->content }}</span>
                        </a>
                    @endforeach
                </div>
            @endif
        </section>
    </main>

</x-layout>
