"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import AuthPageShell from "@/features/auth/components/AuthPageShell";
import { postAuth } from "@/lib/api/config";

export default function ForgotPasswordForm() {
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setEmailError("");

    const form = new FormData(event.currentTarget);

    try {
      const response = await postAuth("forgot-password", {
        email: String(form.get("email")),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Impossible de traiter cette demande.");
        setEmailError(data.errors?.email?.join(" ") ?? "");
        return;
      }

      setSent(true);
    } catch {
      setError("Le serveur d’authentification est inaccessible. Réessayez plus tard.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthPageShell
      title="Retrouvez l’accès à votre compte."
      description="Nous vous aidons à créer un nouveau mot de passe en toute sécurité."
      footer="Le lien de réinitialisation est à usage unique."
    >
      <div className="auth-heading">
        <p>Accès au compte</p>
        <h2>Mot de passe oublié ?</h2>
      </div>

      {sent ? (
        <p className="auth-success" role="status">
          Si un compte correspond à cette adresse, un lien de réinitialisation va
          vous être envoyé. Vérifiez aussi vos courriers indésirables.
        </p>
      ) : (
        <>
          <p className="auth-help">
            Saisissez l’adresse e-mail associée à votre compte.
          </p>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              <span>Adresse e-mail</span>
              <input
                id="forgot-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                autoFocus
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "forgot-email-error" : undefined}
              />
              {emailError && <small id="forgot-email-error">{emailError}</small>}
            </label>
            <button
              className="button auth-submit"
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? "Envoi…" : "Recevoir le lien"}
            </button>
          </form>
        </>
      )}
      <p className="auth-switch">
        <Link href="/login">Retour à la connexion</Link>
      </p>
    </AuthPageShell>
  );
}
