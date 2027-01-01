import type { ReactNode } from "react";
import Link from "next/link";
import BrandMark from "@/components/brand/BrandMark";
import AuthIllustration from "@/features/auth/components/AuthIllustration";

type AuthVisualVariant = "login" | "register" | "forgot" | "reset" | "success";

type AuthPageShellProps = Readonly<{
  title: string;
  description: string;
  footer: string;
  eyebrow?: string;
  highlight?: string;
  variant?: AuthVisualVariant;
  children: ReactNode;
}>;

export default function AuthPageShell({
  title,
  description,
  footer,
  eyebrow = "Le Carnet · Douala",
  highlight,
  variant = "login",
  children,
}: AuthPageShellProps) {
  return (
    <main className="auth-page">
      <div className={`auth-frame auth-frame-${variant}`}>
        <aside className="auth-visual">
          <Link href="/" className="auth-brand" aria-label="Le Carnet — accueil">
            <BrandMark variant="lockup" className="auth-brand-lockup" />
          </Link>
          <div className="auth-visual-copy">
            <p>{eyebrow}</p>
            <h1>
              {title}
              {highlight && <span>{highlight}</span>}
            </h1>
            <span>{description}</span>
          </div>
          <AuthIllustration variant={variant} />
          <p className="auth-visual-footer">{footer}</p>
        </aside>
        <section className="auth-panel">
          <div className="auth-form-card">
            <div className="auth-mobile-brand">
              <Link href="/" aria-label="Le Carnet — accueil">
                <BrandMark variant="lockup" className="auth-brand-lockup" />
              </Link>
            </div>
            <div className="auth-form-shell">{children}</div>
          </div>
        </section>
      </div>
    </main>
  );
}
