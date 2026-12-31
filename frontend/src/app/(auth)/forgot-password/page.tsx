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

export default function MotDePasseOublie() {
  const [envoye, setEnvoye] = useState(false);
  function envoyer(e: FormEvent) {
    e.preventDefault();
    // TODO : demander le lien à votre API
    setEnvoye(true);
  }
  return (
    <AuthShell
      art="cadenas.svg"
      title="Pas d’inquiétude !"
      text="On vous aide à retrouver l’accès à votre compte."
    >
      <form onSubmit={envoyer} className="flex flex-col gap-4">
        <h2 className={`${titre} text-2xl`}>Mot de passe oublié ?</h2>
        <p className="text-sm">
          Entrez votre adresse e-mail et nous vous enverrons un lien pour
          réinitialiser votre mot de passe.
        </p>
        <Field label="Adresse e-mail" type="email" name="email" />
        <button className={bouton}>Envoyer le lien →</button>
        {envoye && (
          <p role="status" className="text-center text-sm text-[#55705A]">
            Si un compte existe, un lien vient d’être envoyé.
          </p>
        )}
        <Retour />
      </form>
    </AuthShell>
  );
}
