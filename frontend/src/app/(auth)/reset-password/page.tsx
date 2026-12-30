import type { Metadata } from "next";
import { Suspense } from "react";
import AuthPageShell from "@/features/auth/components/AuthPageShell";
import ResetPasswordLinkForm from "@/features/auth/components/ResetPasswordLinkForm";

export const metadata: Metadata = {
  title: "Nouveau mot de passe — Le Carnet",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <AuthPageShell
          variant="reset"
          title="Nouveau mot de passe."
          description="Le lien de réinitialisation est personnel et à usage unique."
          footer="Votre compte reste protégé."
        >
          <p className="auth-help" role="status" aria-busy="true">
            Vérification du lien…
          </p>
        </AuthPageShell>
      }
    >
      <ResetPasswordLinkForm />
    </Suspense>
  );
}
