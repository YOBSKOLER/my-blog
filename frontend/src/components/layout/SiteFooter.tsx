import BrandMark from "@/components/brand/BrandMark";
import Link from "next/link";

const legalLinks = [
  ["confidentialite", "Politique de confidentialité"],
  ["conditions-generales", "Conditions générales d’utilisation"],
  ["conditions-pages", "Conditions des pages et profils publics"],
  ["cookies", "Politique relative aux cookies"],
  ["copyright", "Politique de copyright"],
] as const;

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div className="footer-brand-column">
          <Link className="brand-link footer-brand-link" href="/#accueil" aria-label="Le Carnet, retour en haut">
            <BrandMark variant="monogram" />
            <span className="footer-brand-name">Le Carnet</span>
          </Link>
          <p>À Douala, les bonnes relations font les bonnes adresses.</p>
        </div>
        <nav className="footer-navigation" aria-label="Informations légales">
          <p className="footer-nav-title">Informations légales</p>
          {legalLinks.map(([slug, label]) => (
            <Link href={`/legal/${slug}`} key={slug}>
              {label}
            </Link>
          ))}
        </nav>
        <span className="footer-copyright">© Le Carnet</span>
      </div>
    </footer>
  );
}
