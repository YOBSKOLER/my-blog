import Link from "next/link";
import AuthPageShell from "@/features/auth/components/AuthPageShell";

export default function VerifyEmailPage() {
  return (
    <AuthPageShell
      variant="success"
      title="Bienvenue dans Le Carnet."
      description="Un réseau de confiance pour faire circuler les bonnes adresses de Douala."
      footer="Des recommandations reliées à des personnes."
    >
      <div className="auth-heading">
        <p>Votre inscription</p>
        <h2>Votre compte est prêt.</h2>
      </div>
      <p className="auth-help">
        Vous pouvez maintenant découvrir les professionnels recommandés dans
        votre réseau.
      </p>
      <Link className="button auth-submit" href="/">
        Découvrir Le Carnet
      </Link>
    </AuthPageShell>
  );
}
