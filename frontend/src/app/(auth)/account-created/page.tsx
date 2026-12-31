"use client";
import Link from "next/link";
import AuthShell, {
  Field,
  Retour,
  titre,
  bouton,
  lien,
} from "@/features/auth/components/CarnetShell";
export default function CompteCree() {
  return (
    <AuthShell
      art="succes.svg"
      artClass="w-full max-w-lg"
      title="Compte créé avec succès !"
      text="Bienvenue sur Le Carnet. Découvrez maintenant un réseau professionnel de confiance."
    >
      <div className="flex flex-col gap-4">
        <Link href="/" className={bouton}>
          Accéder à mon espace →
        </Link>
      </div>
    </AuthShell>
  );
}
