"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import AuthPageShell from "@/features/auth/components/AuthPageShell";
import { backendBaseUrl, postAuth } from "@/lib/api/config";

export default function RegisterPage() {
  const router = useRouter();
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
      const response = await postAuth("register", {
        name: String(form.get("name")),
        email: String(form.get("email")),
        password: String(form.get("password")),
        password_confirmation: String(form.get("password_confirmation")),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Impossible de créer le compte.");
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
      title="Votre carnet commence ici."
      description="Recommandez des professionnels fiables et retrouvez les contacts utiles de votre quartier."
      footer="Lancement pilote à Douala"
    >
          <div className="auth-heading">
            <p>Votre place dans le carnet</p>
            <h2>Créer votre compte.</h2>
          </div>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <div className="auth-providers">
            <a href={`${backendBaseUrl}/auth/google/redirect`}><span>Continuer avec Google</span></a>
            <a href={`${backendBaseUrl}/auth/apple/redirect`}><span>Continuer avec Apple</span></a>
          </div>
          <p className="auth-legal">
            En continuant, vous acceptez nos <Link href="/legal/conditions-generales">conditions générales</Link> et notre <Link href="/legal/confidentialite">politique de confidentialité</Link>.
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              <span>Nom complet</span>
              <input type="text" name="name" placeholder="Entrez votre nom" autoComplete="name" required autoFocus />
              {fieldErrors.name && <small>{fieldErrors.name.join(" ")}</small>}
            </label>
            <label>
              <span>Adresse e-mail</span>
              <input type="email" name="email" placeholder="vous@exemple.com" autoComplete="email" required />
              {fieldErrors.email && <small>{fieldErrors.email.join(" ")}</small>}
            </label>
            <label>
              <span>Mot de passe</span>
              <input type="password" name="password" placeholder="12 caractères minimum" autoComplete="new-password" minLength={12} required />
              {fieldErrors.password && <small>{fieldErrors.password.join(" ")}</small>}
            </label>
            <label>
              <span>Confirmer le mot de passe</span>
              <input type="password" name="password_confirmation" placeholder="Retapez votre mot de passe" autoComplete="new-password" required />
            </label>
            <button type="submit" className="button auth-submit" disabled={submitting}>
              {submitting ? "Création…" : "Créer mon compte"}
            </button>
            <p className="auth-switch">
              Vous avez déjà un compte ? <Link href="/login">Se connecter</Link>
            </p>
          </form>
    </AuthPageShell>
  );
}
