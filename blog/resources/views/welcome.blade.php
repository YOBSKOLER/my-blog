<x-layout>

    <main class="site-shell page-main">
        <section class="page-intro">
            <div>
                <p class="eyebrow">Notes, idées & histoires</p>
                <h1 class="display-title">Le journal<br>des choses vécues.</h1>
                <p class="intro-copy">Un endroit pour poser les idées et les retrouver.</p>
            </div>
            <a href="{{ route('posts.create') }}" class="button button-primary">
                <span aria-hidden="true">＋</span> Nouvel article
            </a>
        </section>

        <section aria-label="Liste des articles">
            @if ($posts->isEmpty())
                <div class="empty-state">
                    Aucun article pour le moment. Le premier n’attend que vous.
                </div>
            @else
                <div class="post-grid">
                    @foreach ($posts as $post)
                        <a href="{{ route('posts.show', $post) }}" class="post-card">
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
