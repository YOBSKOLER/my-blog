"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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
      <main className="auth-page">
        <section className="auth-panel">
          <div className="auth-form-shell">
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
          </div>
        </section>
      </main>
    );
  }

  return (
    <ResetPasswordForm token={credentials.token} email={credentials.email} />
  );
}
