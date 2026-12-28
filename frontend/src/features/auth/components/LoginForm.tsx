"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import AuthPageShell from "@/features/auth/components/AuthPageShell";
import { backendBaseUrl, postAuth } from "@/lib/api/config";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const socialError = searchParams.get("error");
  const passwordReset = searchParams.get("passwordReset") === "success";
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
      const response = await postAuth("login", {
        email: String(form.get("email")),
        password: String(form.get("password")),
        remember: form.get("remember") === "1",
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
    <AuthPageShell
      title="Retrouvez les bonnes adresses."
      description="Trouvez un professionnel recommandé par quelqu’un dont le nom reste visible."
      footer="Douala · Bonamoussadi · Makepe · Akwa · Bonapriso · Bonanjo"
    >
          <div className="auth-heading">
            <p>Bienvenue dans le carnet</p>
            <h2>Heureux de vous revoir.</h2>
          </div>

          {passwordReset && (
            <p className="auth-success" role="status">
              Votre mot de passe a été modifié. Vous pouvez vous connecter.
            </p>
          )}
          {(error || socialError) && <p className="auth-error" role="alert">{error || socialError}</p>}

          <div className="auth-providers">
            <a href={`${backendBaseUrl}/auth/google/redirect`}><span>Continuer avec Google</span></a>
            <a href={`${backendBaseUrl}/auth/apple/redirect`}><span>Continuer avec Apple</span></a>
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
            <Link className="auth-forgot-link" href="/forgot-password">
              Mot de passe oublié ?
            </Link>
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
    </AuthPageShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
