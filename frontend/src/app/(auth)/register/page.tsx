"use client";
import Link from "next/link";
import AuthShell, {
  Field,
  Retour,
  titre,
  bouton,
  lien,
} from "@/features/auth/components/CarnetShell";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function Inscription() {
  const router = useRouter();
  const [type, setType] = useState("Personnel");
  function envoyer(e: FormEvent) {
    e.preventDefault();
    // TODO : créer le compte via votre API avant de rediriger
    router.push("/verify-email");
  }
  return (
    <AuthShell
      art="femme_inscription.png"
      title="Construisons ensemble un réseau professionnel fort."
      text="Inscrivez-vous et faites partie d’une communauté qui avance."
    >
      <form onSubmit={envoyer} className="flex flex-col gap-4">
        <div>
          <h2 className={`${titre} text-3xl`}>Créer un compte</h2>
          <p className="text-sm">Rejoignez Le Carnet gratuitement</p>
        </div>
        <div className="grid grid-cols-2 text-sm font-semibold">
          {["Personnel", "Entreprise"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`border-b-2 py-2 ${type === t ? "border-[#B8502F]" : "border-[#E5D8CA]"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <Field
          label={type === "Personnel" ? "Nom complet" : "Nom de l’entreprise"}
          name="nom"
        />
        <Field label="Numéro de téléphone" name="telephone" type="tel" />
        <Field label="Adresse e-mail" name="email" type="email" />
        <Field
          label="Mot de passe"
          name="motDePasse"
          type="password"
          minLength={8}
        />
        <label className="flex gap-2 text-xs">
          <input type="checkbox" required />
          J’accepte les Conditions générales d’utilisation et la Politique de
          confidentialité
        </label>
        <button className={bouton}>Créer mon compte →</button>
        <p className="text-center text-xs">
          Déjà membre ?{" "}
          <Link href="/login" className={lien}>
            Se connecter
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
