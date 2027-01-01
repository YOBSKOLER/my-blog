import Link from "next/link";
import AuthPageShell from "@/features/auth/components/AuthPageShell";

export default function AccountCreatedPage() {
  return (
    <AuthPageShell
      variant="success"
      title="Bienvenue dans Le Carnet."
      description="Votre compte est prêt. Découvrez les recommandations de professionnels près de chez vous."
      footer="Les bonnes adresses circulent mieux ensemble."
    >
      <div className="auth-heading">
        <p>Compte créé</p>
        <h2>La confiance commence par un nom.</h2>
      </div>
      <p className="auth-help">
        Rejoignez un réseau où les bonnes adresses et les personnes qui les
        recommandent restent visibles.
      </p>
      <Link className="button auth-submit" href="/">
        Découvrir Le Carnet
      </Link>
    </AuthPageShell>
  );
}
