import type { Metadata } from "next";
import { Suspense } from "react";
import ResetPasswordForm from "@/features/auth/components/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Nouveau mot de passe — Le Carnet",
  referrer: "no-referrer",
  robots: { index: false, follow: false },
};

export default async function ResetPasswordPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ email?: string }>;
}) {
  return (
    <Suspense fallback={<main className="auth-page" aria-busy="true" />}>
      <ResetPasswordContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function ResetPasswordContent({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ email?: string }>;
}) {
  const [{ token }, { email }] = await Promise.all([params, searchParams]);

  return <ResetPasswordForm token={token} email={email ?? ""} />;
}
