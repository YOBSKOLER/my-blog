@section('title', 'Créer un compte — Le Carnet')

<x-layout>
    <main style="min-height: 100vh; display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(420px, 0.92fr); background: var(--paper);">
        <aside style="position: relative; min-height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: clamp(28px, 5vw, 64px); overflow: hidden; color: #fffefa; background: #55705a;">
            <a href="{{ route('posts') }}" aria-label="Le Carnet — accueil">
                <span style="display: inline-flex; align-items: center; gap: 9px; color: #fffefa; font-family: Georgia, 'Times New Roman', serif; font-size: 22px; letter-spacing: 0.06em;">
                    <span style="display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid rgb(255 254 250 / 42%); border-radius: 50%; font-size: 31px; line-height: 1;">c</span>
                    <span>Le Carnet</span>
                </span>
            </a>
            <div style="max-width: 520px;">
                <p style="margin: 0 0 18px; font-size: 12px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase;">Construire une relation vérifiable</p>
                <h1 style="margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(44px, 6vw, 78px); font-weight: 400; line-height: 0.98;">Votre carnet commence ici.</h1>
                <p style="max-width: 430px; margin: 24px 0 0; font-size: 16px; line-height: 1.75; color: rgb(255 254 250 / 82%);">
                    Recommandez des professionnels fiables et retrouvez les contacts utiles de votre quartier.
                </p>
            </div>
            <p style="margin: 0; font-size: 12px; color: rgb(255 254 250 / 68%);">Lancement pilote à Douala</p>
        </aside>

        <section style="min-height: 100vh; display: grid; place-items: center; padding: 40px clamp(22px, 5vw, 72px);">
            <div style="width: min(100%, 440px);">
                <div style="margin-bottom: 20px;">
                    <p style="margin: 0 0 8px; color: var(--olive); font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;">Votre place dans le carnet</p>
                    <h2 style="margin: 0; font-family: Georgia, 'Times New Roman', serif; font-size: clamp(38px, 5vw, 54px); font-weight: 400; line-height: 1;">Créer votre compte.</h2>
                </div>

            <form action="{{ route('register') }}" method="POST" class="form-panel"
                style="gap: 16px; padding: 0; border: 0; background: transparent;">
                @csrf

                @error('social')
                    <p role="alert" style="margin: 0; color: var(--coral-dark); font-size: 13px; text-align: center;">{{ $message }}</p>
                @enderror

                <x-auth.social-providers />

                <p style="margin: -8px 0 0; color: var(--muted); font-size: 12px; line-height: 1.6; text-align: center;">
                    En continuant, vous acceptez nos
                    <a href="{{ route('legal.show', ['document' => 'conditions-generales']) }}" style="color: var(--ink); text-decoration: underline; text-underline-offset: 3px;">conditions générales</a>
                    et notre
                    <a href="{{ route('legal.show', ['document' => 'confidentialite']) }}" style="color: var(--ink); text-decoration: underline; text-underline-offset: 3px;">politique de confidentialité</a>.
                </p>

                <label class="field">
                    <span class="field-label">Nom complet</span>
                    <input type="text" name="name" class="field-input" value="{{ old('name') }}"
                        placeholder="Entrez votre nom" autocomplete="name" required autofocus
                        aria-invalid="{{ $errors->has('name') ? 'true' : 'false' }}"
                        style="border-color: {{ $errors->has('name') ? '#A83C2A' : 'var(--line)' }}; background: #FFFEFA;">
                    @error('name')
                        <span class="field-error" style="color: #A83C2A;">{{ $message }}</span>
                    @enderror
                </label>

                <label class="field">
                    <span class="field-label">Adresse e-mail</span>
                    <input type="email" name="email" class="field-input" value="{{ old('email') }}"
                        placeholder="vous@exemple.com" autocomplete="email" inputmode="email" required
                        aria-invalid="{{ $errors->has('email') ? 'true' : 'false' }}"
                        style="border-color: {{ $errors->has('email') ? '#A83C2A' : 'var(--line)' }}; background: #FFFEFA;">
                    @error('email')
                        <span class="field-error" style="color: #A83C2A;">{{ $message }}</span>
                    @enderror
                </label>

                <label class="field">
                    <span class="field-label">Mot de passe</span>
                    <input type="password" name="password" class="field-input"
                        placeholder="8 caractères minimum" autocomplete="new-password" required
                        aria-invalid="{{ $errors->has('password') ? 'true' : 'false' }}"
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
                    style="width: 100%; min-height: 48px; background: #C44F38; color: #FFFEFA; border-radius: 5px;">
                    Créer mon compte
                </button>

                <p style="margin: 2px 0 0; color: var(--muted); text-align: center; font-size: 13px;">
                    Vous avez déjà un compte ? <a href="{{ route('login') }}" style="color: #20211F; text-decoration: underline; text-underline-offset: 3px;">Se connecter</a>
                </p>
            </form>
            </div>
        </section>
    </main>

    <style>
        @media (max-width: 860px) {
            main[style*="grid-template-columns"] { grid-template-columns: 1fr !important; }
            main[style*="grid-template-columns"] > aside { min-height: 150px !important; justify-content: flex-start; gap: 30px; padding: 24px 22px; }
            main[style*="grid-template-columns"] > aside > div { margin-top: 0; }
            main[style*="grid-template-columns"] > aside > div > p:last-child { display: none; }
            main[style*="grid-template-columns"] > aside > div > p:first-child { display: none; }
            main[style*="grid-template-columns"] > aside > div > h1 { max-width: 310px; font-size: 34px; }
            main[style*="grid-template-columns"] > aside > p { display: none; }
            main[style*="grid-template-columns"] > section { min-height: auto; padding-block: 38px 56px; }
        }
    </style>
</x-layout>
