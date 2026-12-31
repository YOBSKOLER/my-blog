"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AuthPageShell from "@/features/auth/components/AuthPageShell";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm";

export default function ResetPasswordLinkForm() {
  const [ready, setReady] = useState(false);
  const [credentials, setCredentials] = useState<{
    token: string;
    email: string;
  } | null>(null);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const fragment = new URLSearchParams(window.location.hash.slice(1));
      const token = fragment.get("token");
      const email = fragment.get("email");

      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );

      setCredentials(token && email ? { token, email } : null);
      setReady(true);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  if (!credentials) {
    return (
      <AuthPageShell
        variant="reset"
        title="Verifiez votre boite mail"
        description="Nous avons envoyé un lien de réinitialisation à votre adresse e-mail. Cliquez sur le lien pour renitialiser votre mot de passe"
        footer="Votre compte reste protégé."
      >
        <div className="auth-heading">
          <p>Sécurisation du compte</p>
          <h2>{ready ? "Lien indisponible." : "Vérification du lien…"}</h2>
        </div>
        {ready ? (
          <p className="auth-error" role="alert">
            Ce lien est incomplet ou invalide. Demandez un nouveau lien de
            réinitialisation.
          </p>
        ) : (
          <p className="auth-help" role="status" aria-busy="true">
            Vérification du lien…
          </p>
        )}
        <p className="auth-switch">
          <Link href="/forgot-password">Demander un nouveau lien</Link>
        </p>
      </AuthPageShell>
    );
  }

  return (
    <ResetPasswordForm token={credentials.token} email={credentials.email} />
  );
}
