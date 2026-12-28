import type { ReactNode } from "react";
import Link from "next/link";
import BrandMark from "@/components/brand/BrandMark";

type AuthPageShellProps = Readonly<{
  title: string;
  description: string;
  footer: string;
  children: ReactNode;
}>;

export default function AuthPageShell({
  title,
  description,
  footer,
  children,
}: AuthPageShellProps) {
  return (
    <main className="auth-page">
      <aside className="auth-visual">
        <Link href="/" className="auth-brand" aria-label="Le Carnet — accueil">
          <BrandMark variant="monogram" className="auth-brand-mark" />
          <strong>Le Carnet</strong>
        </Link>
        <div className="auth-visual-copy">
          <p>Votre compte Le Carnet</p>
          <h1>{title}</h1>
          <span>{description}</span>
        </div>
        <p className="auth-visual-footer">{footer}</p>
      </aside>
      <section className="auth-panel">
        <div className="auth-form-shell">{children}</div>
      </section>
    </main>
  );
}
