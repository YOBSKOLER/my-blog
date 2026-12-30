"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import AuthPageShell from "@/features/auth/components/AuthPageShell";
import AuthProviders from "@/features/auth/components/AuthProviders";
import { postAuth } from "@/lib/api/config";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [registered, setRegistered] = useState(false);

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

      setRegistered(true);
    } catch {
      setError("Le serveur d’authentification est inaccessible.");
    } finally {
      setSubmitting(false);
    }
  }

  if (registered) {
    return (
      <AuthPageShell
        variant="success"
        title="Compte créé avec"
        highlight="succès !"
        description="Votre espace personnel est prêt. Bienvenue dans Le Carnet."
        footer="Le Carnet · Douala, Cameroun"
      >
        <div className="auth-heading">
          <p>Bienvenue dans Le Carnet</p>
          <h2>Tout est prêt.</h2>
        </div>
        <p className="auth-success" role="status">
          Votre compte a été créé. Vous pouvez maintenant découvrir Le Carnet.
        </p>
        <button
          className="button auth-submit"
          type="button"
          onClick={() => router.push("/")}
        >
          Accéder à mon espace <span aria-hidden="true">→</span>
        </button>
      </AuthPageShell>
    );
  }

  return (
    <AuthPageShell
      variant="register"
      title="Construisons ensemble"
      highlight="un réseau professionnel fort."
      description="Inscrivez-vous et faites partie d’une communauté qui avance grâce aux recommandations de confiance."
      footer="Lancement pilote à Douala"
    >
          <div className="auth-heading">
            <p>Votre place dans le carnet</p>
            <h2>Créer votre compte.</h2>
          </div>

          {error && <p className="auth-error" role="alert">{error}</p>}

          <AuthProviders />
          <p className="auth-legal">
            En continuant, vous acceptez nos <Link href="/legal/conditions-generales">conditions générales</Link> et notre <Link href="/legal/confidentialite">politique de confidentialité</Link>.
          </p>

          <form className="auth-form auth-form-register" onSubmit={handleSubmit}>
            <label>
              <span>Nom complet</span>
              <input id="register-name" type="text" name="name" placeholder="Entrez votre nom" autoComplete="name" required autoFocus aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? "register-name-error" : undefined} />
              {fieldErrors.name && <small id="register-name-error">{fieldErrors.name.join(" ")}</small>}
            </label>
            <label>
              <span>Adresse e-mail</span>
              <input id="register-email" type="email" name="email" placeholder="vous@exemple.com" autoComplete="email" required aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? "register-email-error" : undefined} />
              {fieldErrors.email && <small id="register-email-error">{fieldErrors.email.join(" ")}</small>}
            </label>
            <label>
              <span>Mot de passe</span>
              <input id="register-password" type="password" name="password" placeholder="12 caractères minimum" autoComplete="new-password" minLength={12} required aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? "register-password-error" : undefined} />
              {fieldErrors.password && <small id="register-password-error">{fieldErrors.password.join(" ")}</small>}
            </label>
            <label>
              <span>Confirmer le mot de passe</span>
              <input type="password" name="password_confirmation" placeholder="Retapez votre mot de passe" autoComplete="new-password" required />
            </label>
            <button type="submit" className="button auth-submit" disabled={submitting} aria-busy={submitting}>
              {submitting ? "Création…" : "Créer mon compte"}
            </button>
            <p className="auth-switch">
              Vous avez déjà un compte ? <Link href="/login">Se connecter</Link>
            </p>
          </form>
    </AuthPageShell>
  );
}
