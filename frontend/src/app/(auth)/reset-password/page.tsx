import type { Metadata } from "next";
import { Suspense } from "react";
import ResetPasswordLinkForm from "@/features/auth/components/ResetPasswordLinkForm";

export const metadata: Metadata = {
  title: "Nouveau mot de passe — Le Carnet",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<main className="auth-page" aria-busy="true" />}>
      <ResetPasswordLinkForm />
    </Suspense>
  );
}
