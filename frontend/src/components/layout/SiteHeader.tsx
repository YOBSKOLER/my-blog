import Link from "next/link";
import BrandMark from "@/components/brand/BrandMark";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-link" href="/#accueil" aria-label="Le Carnet, accueil">
          <BrandMark />
        </Link>
        <nav className="main-nav" aria-label="Navigation principale">
          <Link href="/#principe">Le principe</Link>
          <Link href="/#metiers">Métiers</Link>
          <Link href="/#quartiers">Quartiers</Link>
        </nav>
        <div className="header-actions">
          <Link className="header-login" href="/login">
            Se connecter
          </Link>
          <Link className="button button-small" href="/register">
            Rejoindre Le Carnet
          </Link>
        </div>
      </div>
    </header>
  );
}
