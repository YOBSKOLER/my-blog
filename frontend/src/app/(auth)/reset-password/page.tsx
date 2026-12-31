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

export default function Reinitialiser() {
  const [message, setMessage] = useState("");
  function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    if (d.get("nouveau") !== d.get("confirmation"))
      return setMessage("Les mots de passe ne correspondent pas.");
    setMessage("");
    // TODO : envoyer le mot de passe et le jeton du lien à votre API
  }
  return (
    <AuthShell
      art="bouclier.svg"
      title="Nouveau mot de passe"
      text="Choisissez un nouveau mot de passe pour sécuriser votre compte."
    >
      <form onSubmit={envoyer} className="flex flex-col gap-4">
        <h2 className={`${titre} text-2xl`}>
          Réinitialiser votre mot de passe
        </h2>
        <Field
          label="Nouveau mot de passe"
          name="nouveau"
          type="password"
          minLength={8}
        />
        <Field
          label="Confirmer le mot de passe"
          name="confirmation"
          type="password"
          minLength={8}
        />
        {message && (
          <p role="alert" className="text-sm text-[#A83C2A]">
            {message}
          </p>
        )}
        <button className={bouton}>Réinitialiser le mot de passe →</button>
        <Retour />
      </form>
    </AuthShell>
  );
}
