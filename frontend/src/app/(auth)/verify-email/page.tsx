"use client";
import Link from "next/link";
import AuthShell, {
  Field,
  Retour,
  titre,
  bouton,
  lien,
} from "@/features/auth/components/CarnetShell";
export default function VerificationEmail() {
  return (
    <AuthShell
      art="avion.svg"
      title="Vérifiez votre boîte mail"
      text="Nous avons envoyé un lien de vérification à votre adresse e-mail. Cliquez sur le lien pour activer votre compte."
    >
      <div className="flex flex-col gap-4 text-center">
        <p aria-hidden className="text-4xl text-[#B8502F]">
          ✉
        </p>
        <h2 className={`${titre} text-2xl`}>Un email vous a été envoyé !</h2>
        <p className="text-sm">
          Si vous ne le recevez pas, vérifiez vos spams ou demandez un nouvel
          envoi.
        </p>
        <button
          className={bouton}
          onClick={() => {
            /* TODO : renvoyer l’e-mail */
          }}
        >
          Renvoyer l’e-mail
        </button>
        <Retour />
      </div>
    </AuthShell>
  );
}
