"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import AuthPageShell from "@/features/auth/components/AuthPageShell";
import { postAuth } from "@/lib/api/config";

export default function ForgotPasswordForm() {
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sent, setSent] = useState(false);
  const [requestedEmail, setRequestedEmail] = useState("");
  const [resendMessage, setResendMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setEmailError("");

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));

    try {
      const response = await postAuth("forgot-password", {
        email,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Impossible de traiter cette demande.");
        setEmailError(data.errors?.email?.join(" ") ?? "");
        return;
      }

      setRequestedEmail(email);
      setSent(true);
    } catch {
      setError("Le serveur d’authentification est inaccessible. Réessayez plus tard.");
    } finally {
      setSubmitting(false);
    }
  }

  async function resendLink() {
    setSubmitting(true);
    setError("");
    setResendMessage("");

    try {
      const response = await postAuth("forgot-password", {
        email: requestedEmail,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Impossible de traiter cette demande.");
        return;
      }

      setResendMessage("Votre demande a été prise en compte.");
    } catch {
      setError("Le serveur d’authentification est inaccessible. Réessayez plus tard.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthPageShell
      variant="forgot"
      title="Pas d’inquiétude !"
      description="On vous aide à retrouver l’accès à votre compte."
      footer="Le lien de réinitialisation est à usage unique."
    >
      <div className="auth-heading">
        <p>Accès au compte</p>
        <h2>Mot de passe oublié ?</h2>
      </div>

      {sent ? (
        <div className="auth-mail-confirmation" role="status">
          <span className="auth-mail-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M3.5 6.5h17v12h-17z" />
              <path d="m4 7 8 6 8-6" />
              <path d="m8 3 4-2 4 2" />
            </svg>
          </span>
          <h3>Vérifiez votre boîte mail</h3>
          <p>
            Si un compte correspond à cette adresse, un lien de réinitialisation
            va vous être envoyé. Pensez à vérifier vos courriers indésirables.
          </p>
          {error && <p className="auth-error" role="alert">{error}</p>}
          {resendMessage && <p className="auth-success" role="status">{resendMessage}</p>}
          <button
            className="button auth-submit"
            type="button"
            onClick={resendLink}
            disabled={submitting}
            aria-busy={submitting}
          >
            {submitting ? "Envoi…" : "Renvoyer le lien"}
          </button>
          <Link className="auth-mail-back" href="/login">
            Retour à la connexion
          </Link>
        </div>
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
