<x-layout>
    <main class="site-shell page-main" style="min-height: calc(100vh - 76px); display: grid; place-items: center; padding-block: 40px 88px;">
        <section style="width: min(100%, 430px);">
            <div style="margin-bottom: 28px; text-align: center;">
                <p class="eyebrow" style="margin-bottom: 10px;">Votre place dans le carnet</p>
                <h1 class="display-title" style="max-width: none; font-size: clamp(38px, 7vw, 54px);">Créer votre compte.</h1>
            </div>

            <form action="{{ route('register') }}" method="POST" class="form-panel"
                style="gap: 20px; border-radius: 6px; box-shadow: 0 18px 45px rgb(32 33 31 / 8%);">
                @csrf

                <div style="text-align: center; margin-bottom: 2px;">
                    <img src="{{ asset('le-carnet-monogram.svg') }}" alt="Le Carnet" width="44" height="44" style="display: block; margin: 0 auto 12px;">
                    <h2 style="margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: 22px; font-weight: 400;">Vos informations</h2>
                </div>

                <label class="field">
                    <span class="field-label">Nom complet</span>
                    <input type="text" name="name" class="field-input" value="{{ old('name') }}"
                        placeholder="Entrez votre nom" autocomplete="name" required autofocus
                        style="border-color: {{ $errors->has('name') ? '#A83C2A' : 'var(--line)' }}; background: #FFFEFA;">
                    @error('name')
                        <span class="field-error" style="color: #A83C2A;">{{ $message }}</span>
                    @enderror
                </label>

                <label class="field">
                    <span class="field-label">Adresse e-mail</span>
                    <input type="email" name="email" class="field-input" value="{{ old('email') }}"
                        placeholder="vous@exemple.com" autocomplete="email" required
                        style="border-color: {{ $errors->has('email') ? '#A83C2A' : 'var(--line)' }}; background: #FFFEFA;">
                    @error('email')
                        <span class="field-error" style="color: #A83C2A;">{{ $message }}</span>
                    @enderror
                </label>

                <label class="field">
                    <span class="field-label">Mot de passe</span>
                    <input type="password" name="password" class="field-input"
                        placeholder="8 caractères minimum" autocomplete="new-password" required
                        style="border-color: {{ $errors->has('password') ? '#A83C2A' : 'var(--line)' }}; background: #FFFEFA;">
                    @error('password')
                        <span class="field-error" style="color: #A83C2A;">{{ $message }}</span>
                    @enderror
                </label>

                <label class="field">
                    <span class="field-label">Confirmer le mot de passe</span>
                    <input type="password" name="password_confirmation" class="field-input"
                        placeholder="Retapez votre mot de passe" autocomplete="new-password" required
                        style="background: #FFFEFA;">
                </label>

                <button type="submit" class="button button-primary"
                    style="width: 100%; min-height: 48px; background:var(--coral); color: #FFFEFA; border-radius: 4px;">
                    Créer mon compte 
                </button>

                <p style="margin: 2px 0 0; color: var(--muted); text-align: center; font-size: 13px;">
                    Vous avez déjà un compte ? <a href="{{ route('login') }}" style="color: #20211F; text-decoration: underline; text-underline-offset: 3px;">Se connecter</a>
                </p>
            </form>
        </section>
    </main>
</x-layout>
