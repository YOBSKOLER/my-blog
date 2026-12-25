const backendUrl = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api").replace(
  /\/api\/?$/,
  "",
);

const launchServices = [
  {
    number: "01",
    title: "Plomberie",
    description: "Une fuite, une installation, une réparation.",
  },
  {
    number: "02",
    title: "Électricité",
    description: "Un dépannage sûr, recommandé dans votre quartier.",
  },
  {
    number: "03",
    title: "Clim & réfrigération",
    description: "Installation et entretien, maison ou commerce.",
  },
  {
    number: "04",
    title: "Coiffure & esthétique",
    description: "Des adresses fiables, près de chez vous.",
  },
  {
    number: "05",
    title: "Photo & vidéo",
    description: "Des professionnels pour vos événements.",
  },
  {
    number: "06",
    title: "Services tech",
    description:
      "Sites web, dépannage PC et téléphone, Wi-Fi, caméras, graphisme et community management.",
  },
];

const pilotNeighborhoods = [
  "Makepe",
  "Bonamoussadi",
  "Akwa",
  "Bonapriso",
  "Bonanjo",
];

function BrandMark() {
  return (
    <span className="brand-lockup" aria-label="Le Carnet">
      <svg className="brand-symbol" viewBox="0 0 74 78" aria-hidden="true">
        <text
          x="4"
          y="56"
          fill="currentColor"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontSize="66"
        >
          c
        </text>
        <circle cx="53" cy="49" r="3.3" fill="var(--coral)" />
        <path d="M7 64h50M7 69h41" fill="none" stroke="var(--olive)" strokeWidth="1.3" />
      </svg>
      <span className="brand-name">Le Carnet</span>
    </span>
  );
}

function NetworkArtwork() {
  return (
    <svg
      className="network-lines"
      viewBox="0 0 680 500"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M74 112 209 162l104-93 133 99 142-48" />
      <path d="m88 354 121-192 114 154 123-148 123 143" />
      <path d="m209 162 0 192 114-93 123 5 142-159" />
      <path d="m313 69 10 192 123 5 0-98" />
      <circle cx="74" cy="112" r="5" />
      <circle cx="209" cy="162" r="7" />
      <circle cx="313" cy="69" r="5" />
      <circle cx="323" cy="261" r="8" />
      <circle cx="446" cy="168" r="6" />
      <circle cx="588" cy="120" r="5" />
      <circle cx="88" cy="354" r="5" />
      <circle cx="209" cy="354" r="6" />
      <circle cx="560" cy="311" r="7" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand-link" href="#accueil" aria-label="Le Carnet, accueil">
            <BrandMark />
          </a>
          <nav className="main-nav" aria-label="Navigation principale">
            <a href="#principe">Le principe</a>
            <a href="#metiers">Métiers</a>
            <a href="#quartiers">Quartiers</a>
          </nav>
          <div className="header-actions">
            <a className="header-login" href={`${backendUrl}/login`}>
              Se connecter
            </a>
            <a className="button button-small" href={`${backendUrl}/register`}>
              Rejoindre Le Carnet
            </a>
          </div>
        </div>
      </header>

      <section className="hero section-shell" id="accueil">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Douala, on se connaît
          </p>
          <h1>
            Le bon pro.
            <br />
            <span>La bonne</span> recommandation.
          </h1>
          <p className="hero-description">
            Un plombier vers Makepe. Une coiffeuse à Bonamoussadi. Trouvez des
            professionnels recommandés par des personnes qui engagent leur nom.
          </p>
          <div className="hero-actions">
            <a className="button" href="#principe">
              Découvrir le principe
              <span className="button-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a className="text-link" href="#quartiers">
              Voir les quartiers pilotes
            </a>
          </div>
          <p className="hero-note">
            Pas un CV à parcourir. Pas un numéro trouvé au hasard.
          </p>
        </div>

        <div className="hero-art" aria-label="Aperçu de la recommandation sur Le Carnet">
          <NetworkArtwork />
          <div className="art-caption">
            <span className="caption-dot" />
            Un carnet d’adresses qui se transmet
          </div>
          <div className="network-stack" aria-label="Exemples illustratifs, pas des profils réels">
            <article className="service-card service-card-back card-tech" tabIndex={0}>
              <div className="card-topline">
                <span>Services tech</span>
                <span className="card-number">04</span>
              </div>
              <h2>Le bon contact, déjà dans votre réseau.</h2>
              <div className="card-footer">
                <span className="card-link-mark" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span>Recommandation nominative</span>
              </div>
            </article>
            <article className="service-card service-card-back card-plumbing" tabIndex={0}>
              <div className="card-topline">
                <span>Plomberie · Makepe</span>
                <span className="card-number">02</span>
              </div>
              <h2>Un voisin connaît déjà quelqu’un de fiable.</h2>
              <div className="card-footer">
                <span className="avatar-pair" aria-hidden="true">
                  <i>V</i>
                  <i>R</i>
                </span>
                <span>Le nom du recommandeur reste visible</span>
              </div>
            </article>
            <article className="service-card service-card-front" tabIndex={0}>
              <div className="card-topline">
                <span>Électricité · Bonamoussadi</span>
                <span className="card-number">01</span>
              </div>
              <p className="card-kicker">Un contact recommandé</p>
              <h2>La confiance commence par un nom.</h2>
              <div className="recommendation-row">
                <span className="recommendation-avatar">R</span>
                <span>
                  <strong>Recommandation visible</strong>
                  <small>Quelqu’un engage sa réputation.</small>
                </span>
                <span className="recommendation-check" aria-label="Recommandation">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="m3.5 8.2 2.8 2.8 6.2-6.1" />
                  </svg>
                </span>
              </div>
              <div className="card-footer card-footer-split">
                <span>Appel direct</span>
                <span>WhatsApp</span>
              </div>
            </article>
          </div>
          <p className="art-disclaimer">Aperçu illustratif · aucune fiche réelle</p>
          <div className="orbit-note">
            <span className="orbit-icon" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <circle cx="9" cy="16" r="4" />
                <circle cx="23" cy="9" r="4" />
                <circle cx="23" cy="23" r="4" />
                <path d="m12.5 14.2 6.1-3.1M12.5 17.8l6.1 3.1" />
              </svg>
            </span>
            <span>
              <strong>La recommandation circule.</strong>
              <small>La responsabilité aussi.</small>
            </span>
          </div>
        </div>
        <a className="hero-scroll" href="#constat">
          <span />
          Le constat
        </a>
      </section>

      <section className="launch-bar" aria-label="Périmètre du lancement">
        <div className="section-shell launch-bar-inner">
          <span className="launch-label">Le lancement, ici et maintenant</span>
          <span>Douala</span>
          <span>5 quartiers pilotes</span>
          <span>Des professionnels recommandés</span>
          <span>Un contact direct</span>
        </div>
      </section>

      <section className="problem-section section-shell" id="constat">
        <div className="section-heading">
          <p className="eyebrow">Le vrai problème</p>
          <h2>
            Les bonnes adresses existent.
            <br />
            <span>Mais elles se perdent dans les messages.</span>
          </h2>
        </div>
        <div className="problem-grid">
          <div className="problem-quote">
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote>Tu connais un bon plombier près de Makepe&nbsp;?</blockquote>
            <p>La bonne question circule déjà partout à Douala.</p>
          </div>
          <div className="problem-copy">
            <p>
              Dans les groupes WhatsApp, les statuts et les conversations de
              quartier, on s’échange des contacts. Mais on ne sait pas toujours
              qui connaît vraiment la personne, ni comment s’est passé le
              travail.
            </p>
            <p>
              <strong>Le Carnet garde ce qui compte :</strong> le métier, le
              quartier et le nom de celle ou celui qui recommande.
            </p>
          </div>
        </div>
      </section>

      <section className="principle-section" id="principe">
        <div className="section-shell principle-inner">
          <div className="principle-copy">
            <p className="eyebrow">La différence Le Carnet</p>
            <h2>
              Une recommandation,
              <br />
              <span>ça engage quelqu’un.</span>
            </h2>
            <p>
              Ici, une recommandation n’est pas une étoile anonyme. Le nom de la
              personne qui recommande reste visible. Après le travail, le client
              peut confirmer comment cela s’est passé.
            </p>
            <a className="text-link text-link-dark" href="#parcours">
              Voir les trois étapes <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="trust-card" aria-label="Principe de recommandation">
            <div className="trust-card-header">
              <span>La confiance, sans détour</span>
              <span className="trust-stamp">LE PRINCIPE</span>
            </div>
            <div className="trust-connection" aria-hidden="true">
              <span className="trust-person">P</span>
              <span className="trust-line" />
              <span className="trust-person trust-person-highlight">R</span>
              <span className="trust-line" />
              <span className="trust-person">C</span>
            </div>
            <div className="trust-labels">
              <span>Une personne<br />recommande</span>
              <span>Le contact est<br />identifié</span>
              <span>Le client<br />confirme</span>
            </div>
            <div className="trust-card-note">
              <span className="trust-note-mark" aria-hidden="true">c.</span>
              <p>Pas de promesse anonyme. Une relation qui peut répondre de son conseil.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="steps-section section-shell" id="parcours">
        <div className="section-heading section-heading-centered">
          <p className="eyebrow">Simple comme dans la vraie vie</p>
          <h2>Un contact utile, en trois étapes.</h2>
          <p>Pas de messagerie en plus. Vous échangez directement avec le professionnel.</p>
        </div>
        <ol className="steps-grid">
          <li className="step-card">
            <span className="step-index">01</span>
            <h3>Cherchez près de vous</h3>
            <p>Choisissez un métier et un quartier parmi ceux du lancement à Douala.</p>
          </li>
          <li className="step-card">
            <span className="step-index">02</span>
            <h3>Voyez qui recommande</h3>
            <p>La recommandation est rattachée à une personne, pas à une note anonyme.</p>
          </li>
          <li className="step-card">
            <span className="step-index">03</span>
            <h3>Contactez directement</h3>
            <p>Appelez ou passez par WhatsApp. Après le travail, confirmez votre expérience.</p>
          </li>
        </ol>
      </section>

      <section className="services-section" id="metiers">
        <div className="section-shell">
          <div className="services-heading">
            <div className="section-heading">
              <p className="eyebrow">Périmètre de départ</p>
              <h2>Les métiers dont on a besoin pour de vrai.</h2>
            </div>
            <p>
              Un lancement resserré pour mieux vérifier les premiers contacts,
              sur le terrain et dans les quartiers.
            </p>
          </div>
          <ul className="service-list">
            {launchServices.map((service) => (
              <li className="service-list-item" key={service.number}>
                <span className="service-list-number">{service.number}</span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
                {/* <span className="service-list-arrow" aria-hidden="true">
                  ↗
                </span> */}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="neighborhood-section section-shell" id="quartiers">
        <div className="neighborhood-copy">
          <p className="eyebrow">Un départ à taille humaine</p>
          <h2>
            On commence
            <br />
            <span>près de chez vous.</span>
          </h2>
          <p>
            Pas toute l’Afrique en un jour. D’abord cinq quartiers de Douala,
            avec des contacts que l’on peut rencontrer et vérifier.
          </p>
        </div>
        <div className="neighborhood-map" aria-label="Quartiers de lancement à Douala">
          <svg className="map-lines" viewBox="0 0 500 310" aria-hidden="true">
            <path d="M52 91 166 53l92 54 106-39 83 63-48 109-114 23-98-44-99 31-37-91Z" />
            <path d="m52 91 135 128 71-112 127 14-99 108-28-122-161-54 205 68 97-44" />
            <circle cx="52" cy="91" r="4" />
            <circle cx="166" cy="53" r="4" />
            <circle cx="258" cy="107" r="4" />
            <circle cx="364" cy="68" r="4" />
            <circle cx="447" cy="131" r="4" />
            <circle cx="399" cy="240" r="4" />
            <circle cx="285" cy="263" r="4" />
            <circle cx="187" cy="219" r="4" />
            <circle cx="88" cy="250" r="4" />
          </svg>
          <span className="map-label map-label-makepe">Makepe</span>
          <span className="map-label map-label-bonamoussadi">Bonamoussadi</span>
          <span className="map-label map-label-akwa">Akwa</span>
          <span className="map-label map-label-bonapriso">Bonapriso</span>
          <span className="map-label map-label-bonanjo">Bonanjo</span>
          <span className="map-caption">Douala · quartiers pilotes</span>
        </div>
        <ul className="neighborhood-pills" aria-label="Les cinq quartiers pilotes">
          {pilotNeighborhoods.map((neighborhood) => (
            <li key={neighborhood}>{neighborhood}</li>
          ))}
        </ul>
      </section>

      <section className="closing-section">
        <div className="section-shell closing-inner">
          <div>
            <p className="eyebrow">Le Carnet commence avec vous</p>
            <h2>Un bon contact mérite de ne pas se perdre.</h2>
            <p>
              Cherchez, recommandez, et faites circuler les bonnes adresses de
              votre quartier.
            </p>
          </div>
          <a className="button button-light" href={`${backendUrl}/register`}>
            Rejoindre Le Carnet
            <span className="button-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-shell footer-inner">
          <a className="brand-link" href="#accueil" aria-label="Le Carnet, retour en haut">
            <BrandMark />
          </a>
          <p>À Douala, les bonnes relations font les bonnes adresses.</p>
          <span className="footer-copyright">Le Carnet · Cameroun</span>
        </div>
      </footer>
    </main>
  );
}
