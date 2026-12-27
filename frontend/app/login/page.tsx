"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import BrandMark from "../../components/BrandMark";

const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api").replace(/\/$/, "");
const backendUrl = apiUrl.replace(/\/api$/, "");

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const socialError = searchParams.get("error");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setFieldErrors({});

    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
          remember: form.get("remember") === "1",
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Impossible de se connecter.");
        setFieldErrors(data.errors ?? {});
        return;
      }

      router.push("/");
    } catch {
      setError("Le serveur d’authentification est inaccessible.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <aside className="auth-visual">
        <Link href="/" className="auth-brand" aria-label="Le Carnet — accueil">
          <BrandMark variant="monogram" className="auth-brand-mark" />
          <strong>Le Carnet</strong>
        </Link>
        <div className="auth-visual-copy">
          <p>Votre réseau, près de chez vous</p>
          <h1>Retrouvez les bonnes adresses.</h1>
          <span>Trouvez un professionnel recommandé par quelqu’un dont le nom reste visible.</span>
        </div>
        <p className="auth-visual-footer">Douala · Bonamoussadi · Makepe · Akwa · Bonapriso · Bonanjo</p>
      </aside>

      <section className="auth-panel">
        <div className="auth-form-shell">
          <div className="auth-heading">
            <p>Bienvenue dans le carnet</p>
            <h2>Heureux de vous revoir.</h2>
          </div>

          {(error || socialError) && <p className="auth-error" role="alert">{error || socialError}</p>}

          <div className="auth-providers">
            <a href={`${backendUrl}/auth/google/redirect`}><span>Continuer avec Google</span></a>
            <a href={`${backendUrl}/auth/apple/redirect`}><span>Continuer avec Apple</span></a>
          </div>
          <div className="auth-divider"><span />ou avec votre adresse e-mail<span /></div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              <span>Adresse e-mail</span>
              <input type="email" name="email" placeholder="vous@exemple.com" autoComplete="email" required autoFocus />
              {fieldErrors.email && <small>{fieldErrors.email.join(" ")}</small>}
            </label>
            <label>
              <span>Mot de passe</span>
              <input type="password" name="password" placeholder="Votre mot de passe" autoComplete="current-password" required />
              {fieldErrors.password && <small>{fieldErrors.password.join(" ")}</small>}
            </label>
            <label className="auth-checkbox">
              <input type="checkbox" name="remember" value="1" />
              Se souvenir de moi
            </label>
            <button type="submit" className="button auth-submit" disabled={submitting}>
              {submitting ? "Connexion…" : "Se connecter"}
            </button>
            <p className="auth-switch">
              Nouveau sur Le Carnet ? <Link href="/register">Créer un compte</Link>
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
