<x-layout>
    <main class="site-shell page-main" style="min-height: calc(100vh - 76px); display: grid; place-items: center; padding-block: 40px 88px;">
        <section style="width: min(100%, 460px);">
            <div style="margin-bottom: 28px; text-align: center;">
                <p class="eyebrow" style="margin-bottom: 10px;">Bienvenue dans le carnet</p>
                <h1 class="display-title" style="max-width: none; font-size: clamp(38px, 7vw, 54px);">Heureux de vous revoir.</h1>
            </div>

            <form action="{{ url('/login') }}" method="POST" class="form-panel"
                style="gap: 20px; border-radius: 8px; box-shadow: 0 18px 45px rgb(32 33 31 / 8%);">
                @csrf

                <div style="text-align: center; margin-bottom: 2px;">
                    <img src="{{ asset('le-carnet-monogram.svg') }}" alt="" width="58" height="58" style="display: block; margin: 0 auto 12px;">
                    <h2 style="margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: 22px; font-weight: 400;">Connexion à votre compte</h2>
                </div>

                @error('social')
                    <p role="alert" style="margin: 0; color: var(--coral-dark); font-size: 13px; text-align: center;">{{ $message }}</p>
                @enderror

                <x-auth.social-providers />

                <label class="field">
                    <span class="field-label">Adresse e-mail</span>
                    <input type="email" name="email" class="field-input" value="{{ old('email') }}"
                        placeholder="vous@exemple.com" autocomplete="email" required autofocus
                        aria-invalid="{{ $errors->has('email') ? 'true' : 'false' }}"
                        style="border-color: {{ $errors->has('email') ? '#A83C2A' : 'var(--line)' }}; background: #FFFEFA;">
                    @error('email')
                        <span class="field-error" style="color: #A83C2A;">{{ $message }}</span>
                    @enderror
                </label>

                <label class="field">
                    <span class="field-label">Mot de passe</span>
                    <input type="password" name="password" class="field-input"
                        placeholder="Votre mot de passe" autocomplete="current-password" required
                        style="border-color: {{ $errors->has('password') ? '#A83C2A' : 'var(--line)' }}; background: #FFFEFA;">
                    @error('password')
                        <span class="field-error" style="color: #A83C2A;">{{ $message }}</span>
                    @enderror
                </label>

                <label style="display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 13px;">
                    <input type="checkbox" name="remember" value="1" style="accent-color: var(--olive);">
                    Se souvenir de moi
                </label>

                <button type="submit" class="button button-primary"
                    style="width: 100%; min-height: 48px; background: #C44F38; color: #FFFEFA; border-radius: 5px;">
                    Se connecter
                </button>

                <p style="margin: 2px 0 0; color: var(--muted); text-align: center; font-size: 13px;">
                    Nouveau sur Le Carnet ? <a href="{{ route('register') }}" style="color: #20211F; text-decoration: underline; text-underline-offset: 3px;">Créer un compte</a>
                </p>
            </form>
        </section>
    </main>
</x-layout>
