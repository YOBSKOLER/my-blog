"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import AuthPageShell from "@/features/auth/components/AuthPageShell";
import { postAuth } from "@/lib/api/config";

type ResetPasswordFormProps = Readonly<{
  token: string;
  email: string;
}>;

export default function ResetPasswordForm({
  token,
  email,
}: ResetPasswordFormProps) {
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
      const response = await postAuth("reset-password", {
        token,
        email,
        password: String(form.get("password")),
        password_confirmation: String(form.get("password_confirmation")),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message ?? "Le lien est invalide ou a expiré.");
        setFieldErrors(data.errors ?? {});
        return;
      }

      router.replace("/login?passwordReset=success");
    } catch {
      setError("Le serveur d’authentification est inaccessible. Réessayez plus tard.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthPageShell
      variant="reset"
      title="Nouveau mot de passe."
      description="Choisissez un nouveau mot de passe pour accéder à votre compte."
      footer="Ne communiquez jamais ce lien à une autre personne."
    >
      <div className="auth-heading">
        <p>Sécurisation du compte</p>
        <h2>Nouveau mot de passe.</h2>
      </div>
      <p className="auth-help">
        Créez un mot de passe d’au moins 12 caractères.
      </p>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          <span>Nouveau mot de passe</span>
          <input
            id="reset-password"
            type="password"
            name="password"
            autoComplete="new-password"
            minLength={12}
            required
            autoFocus
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={fieldErrors.password ? "reset-password-error" : undefined}
          />
          {fieldErrors.password && <small id="reset-password-error">{fieldErrors.password.join(" ")}</small>}
        </label>
        <label>
          <span>Confirmer le mot de passe</span>
          <input
            id="reset-password-confirmation"
            type="password"
            name="password_confirmation"
            autoComplete="new-password"
            minLength={12}
            required
            aria-invalid={Boolean(fieldErrors.password_confirmation)}
            aria-describedby={fieldErrors.password_confirmation ? "reset-confirmation-error" : undefined}
          />
          {fieldErrors.password_confirmation && <small id="reset-confirmation-error">{fieldErrors.password_confirmation.join(" ")}</small>}
        </label>
        <button className="button auth-submit" type="submit" disabled={submitting} aria-busy={submitting}>
          {submitting ? "Modification…" : "Modifier le mot de passe"}
        </button>
      </form>
      <p className="auth-switch">
        <Link href="/forgot-password">Demander un nouveau lien</Link>
      </p>
    </AuthPageShell>
  );
}
