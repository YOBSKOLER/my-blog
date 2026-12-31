"use client";
import Link from "next/link";
import { useState, InputHTMLAttributes, ReactNode } from "react";
import { Source_Serif_4 } from "next/font/google";

const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--serif",
});
export const titre =
  "font-[family-name:var(--serif)] font-semibold leading-tight";
export const bouton =
  "block w-full rounded-md bg-[#B8502F] px-4 py-3 text-center text-sm font-semibold text-white hover:bg-[#9F4226]";
export const lien = "text-[#A83C2A] underline";

export default function AuthShell({
  title,
  text,
  art,
  artClass = "w-full max-w-sm",
  children,
}: {
  title: ReactNode;
  text: string;
  art: string;
  artClass?: string;
  children?: ReactNode;
}) {
  return (
    <main
      className={`${serif.variable} min-h-screen bg-[#FBF1E6] text-[#20211F]`}
    >
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 p-6 md:grid-cols-2">
        <section className="flex flex-col gap-5">
          <p className={`${titre} tracking-wide`}>
            <span className="mr-2 text-3xl">
              C<span className="text-[#B8502F]">.</span>
            </span>
            LE CARNET
          </p>
          <h1 className={`${titre} text-4xl`}>{title}</h1>
          <p className="max-w-sm">{text}</p>
          <img src={`/illustrations/${art}`} alt="" className={artClass} />
        </section>
        {children && (
          <section className="w-full max-w-md justify-self-center rounded-xl bg-[#FFFBF5] p-8 shadow-lg">
            {children}
          </section>
        )}
      </div>
    </main>
  );
}

export function Field({
  label,
  type = "text",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const [visible, setVisible] = useState(false);
  const secret = type === "password";
  return (
    <div className="relative">
      <input
        {...props}
        aria-label={label}
        placeholder={label}
        required
        type={secret && visible ? "text" : type}
        className="w-full rounded-md border border-[#E5D8CA] bg-transparent px-4 py-3 pr-20 text-sm outline-none focus:border-[#B8502F]"
      />
      {secret && (
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="absolute right-3 top-3 text-xs text-[#6B5F55]"
        >
          {visible ? "Masquer" : "Afficher"}
        </button>
      )}
    </div>
  );
}

export function Retour() {
  return (
    <Link href="/login" className="text-center text-xs underline">
      Retour à la connexion
    </Link>
  );
}
