"use client";
import Link from "next/link";
import AuthShell, {
  Field,
  Retour,
  titre,
  bouton,
  lien,
} from "@/features/auth/components/CarnetShell";
import { FormEvent } from "react";

export default function Connexion() {
  function envoyer(e: FormEvent) {
    e.preventDefault();
    // TODO : appeler votre API de connexion
  }
  return (
    <AuthShell
      art="ville_connexion.png"
      artClass="w-full rounded-lg"
      title={
        <>
          Les relations ouvrent des portes.{" "}
          <em className="text-[#B8502F]">
            La confiance construit la réputation.
          </em>
        </>
      }
      text="Rejoignez Le Carnet et connectez-vous à un réseau professionnel fiable au Cameroun."
    >
      <form onSubmit={envoyer} className="flex flex-col gap-4">
        <div>
          <h2 className={`${titre} text-3xl`}>Connexion</h2>
          <p className="text-sm">Accédez à votre compte</p>
        </div>
        <Field label="Adresse e-mail ou nom d’utilisateur" name="identifiant" />
        <Field label="Mot de passe" name="motDePasse" type="password" />
        <div className="flex justify-between text-xs">
          <label className="flex gap-2">
            <input type="checkbox" name="souvenir" />
            Se souvenir de moi
          </label>
          <Link href="/forgot-password" className={lien}>
            Mot de passe oublié ?
          </Link>
        </div>
        <button className={bouton}>Se connecter →</button>
        <p className="text-center text-xs text-[#6B5F55]">ou continuer avec</p>
        <div className="grid grid-cols-2 gap-3">
          {["Google", "Apple"].map((n) => (
            <button
              key={n}
              type="button"
              className="rounded-md border border-[#E5D8CA] py-2 text-sm font-semibold"
            >
              {n}
            </button>
          ))}
        </div>
        <p className="text-center text-xs">
          Vous n’avez pas de compte ?{" "}
          <Link href="/register" className={lien}>
            Inscrivez-vous
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
