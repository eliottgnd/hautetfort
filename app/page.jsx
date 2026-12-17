import Link from 'next/link';
import Ancre from '@/app/components/Ancre';
import Marque from '@/app/components/Marque';

const points = [
  {
    titre: 'Expression et identité',
    texte: "L'art oratoire comme moyen d'oser et d'assumer son identité face au regard de l'autre.",
  },
  {
    titre: 'Compétences clés',
    texte: "Développer l'audace, la créativité et l'esprit critique pour une communication qui porte.",
  },
  {
    titre: 'Accompagnement personnalisé',
    texte: 'Un suivi adapté pour trouver les mots justes et la bonne posture dans chaque situation.',
  },
  {
    titre: 'Impact et conviction',
    texte: 'Développer sa capacité à convaincre et à avoir un impact réel dans ses interventions.',
  },
];

const offres = [
  {
    titre: 'Formation en entreprise',
    image: '/assets/images/hef5.jpg',
    texte:
      "Des formations personnalisées pour renforcer la prise de parole et la communication en entreprise, avec des exercices pratiques et des sessions adaptées à vos besoins.",
    details: [
      'Objectif : améliorer la communication interne et externe.',
      'Durée : de 3 h à 2 jours selon le programme.',
      'Devis sur demande.',
    ],
  },
  {
    titre: 'Atelier éloquence adultes',
    image: '/assets/images/hef11.jpg',
    texte:
      "Gagnez en aisance à l'oral grâce à nos ateliers interactifs. Apprenez à gérer votre stress et à captiver votre audience.",
    details: [
      "Objectif : développer la confiance, l'audace, la créativité et la technique.",
      'Un atelier par mois, infos sur Facebook : Haut et Fort Eloquence.',
      'Public : entrepreneurs, cadres, étudiants…',
    ],
  },
  {
    titre: "Concours d'éloquence, tout âge",
    image: '/assets/images/hef9.jpg',
    texte:
      "Des concours pour développer son talent d'orateur et se mesurer à d'autres participants dans un cadre bienveillant.",
    details: [
      'Objectif : stimuler la créativité et la prise de parole en public.',
      'Public : écoles, facultés, entreprises…',
      'Modalités : de la demi-journée à 3 jours, entre théorie et pratique.',
      'Devis sur mesure.',
    ],
  },
  {
    titre: 'Théâtre forum',
    image: '/assets/images/hef12.jpg',
    texte:
      'Le théâtre forum comme moyen de travailler des problématiques sociales dans un cadre collaboratif.',
    details: [
      "Objectif : encourager l'engagement collectif et la prise de recul.",
      'Public : associations, entreprises et particuliers.',
      'Durée : entre 3 et 10 séances.',
    ],
  },
  {
    titre: 'Team building',
    image: '/assets/images/hef8.jpg',
    texte:
      "Par l'art et le théâtre, nous renforçons les liens d'un collectif : fédérer le groupe, le mettre en confiance, apprendre à rire de soi et à se dévoiler.",
    details: [
      'Objectif : cohésion de groupe et intelligence collective.',
      'Durée : demi-journée ou journée complète.',
    ],
  },
];

const fondateurs = [
  {
    nom: 'Kévin',
    photo: '/assets/images/kevin.jpeg',
    texte:
      "Fort de son expérience d'éducateur spécialisé et de dix ans de pratique du théâtre, Kévin jongle avec les arts pour faire grandir, accompagner et fédérer un groupe avec exigence et bienveillance.",
    linkedin: 'https://www.linkedin.com/in/k%C3%A9vin-vavasseur-10b8a563/',
  },
  {
    nom: 'Dylan',
    photo: '/assets/images/dylan.jpeg',
    texte:
      "Grâce à son expertise dans la conception et l'animation d'ateliers pédagogiques et de concours, Dylan accompagne du CM1 au master la montée en compétence en éloquence et en rhétorique.",
    linkedin: 'https://www.linkedin.com/in/dylan-masson-298375b8/',
  },
];

const galerie = [
  'Eloquentia Jules Ferry Janv 2023 (1).jpg',
  'Eloquentia Jules Ferry Janv 2023 (2).jpg',
  'Eloquentia Jules Ferry Janv 2023 (3).jpg',
  'Eloquentia Jules Ferry Janv 2023 (4).jpg',
  'Eloquentia Jules Ferry Janv 2023.jpg',
  'Photo enfant de Eliott.jpg',
  'hef1.jpg', 'hef2.jpg', 'hef3.jpg', 'hef4.jpg', 'hef5.jpg', 'hef6.jpg',
  'hef7.jpg', 'hef8.jpg', 'hef9.jpg', 'hef10.jpg', 'hef11.jpg', 'hef12.jpg',
  'hef13.jpeg', 'hef14.jpeg', 'hef15.png', 'hef16.png', 'hef17.jpg',
].map((f) => `/assets/images/${encodeURI(f)}`);

export default function Home() {
  return (
    <main className="page">
      <Marque />

      {/* Ouverture */}
      <header className="hero">
        <p className="label masque"><span data-monte>Éloquence &amp; théâtre · Pays Basque</span></p>
        <h1 className="titre-hero masque"><span data-monte>Trouvez votre voix.</span></h1>
        <p className="chapeau masque"><span data-monte>
          L'association Haut et Fort donne les clés de la prise de parole en
          public, à tous les âges.
        </span></p>
        <div className="masque"><p className="actions" data-monte>
          <Ancre href="/#offres" className="action">Nos ateliers</Ancre>
          <Link href="/accompagnement-individuel" className="action">Accompagnement individuel</Link>
        </p></div>
      </header>

      <div className="photo-large" data-net data-parallaxe>
        <img src="/assets/images/mission.jpg" alt="Un atelier Haut et Fort" />
      </div>

      {/* Citation */}
      <figure className="citation" data-entre>
        <blockquote>« On naît poète, on devient orateur. »</blockquote>
        <figcaption>Cicéron</figcaption>
      </figure>

      {/* À propos */}
      <section id="apropos" className="section" data-entre>
        <p className="label">À propos</p>
        <h2 className="titre-section">
          Que chacun puisse déployer ses compétences pour exprimer qui il est.
        </h2>
        <ol className="points">
          {points.map((p, i) => (
            <li key={p.titre}>
              <span className="numero">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="titre-ligne">{p.titre}</h3>
              <p className="texte">{p.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* En ce moment */}
      <section className="section" data-entre>
        <p className="label">En ce moment</p>
        <div className="evenement">
          <div className="cadre cadre--affiche" data-net>
            <img src="/assets/images/en-ce-moment.jpeg" alt="Atelier d'éloquence" />
          </div>
          <div>
            <h2 className="titre-section">Atelier d'éloquence</h2>
            <dl className="infos">
              <dt>Quand</dt>
              <dd>Vendredi 21 février à 19 h 30</dd>
              <dt>Où</dt>
              <dd>Studio B.A, 10 rue Chapeler, 64200 Biarritz</dd>
              <dt>Tarif</dt>
              <dd>20 € plein · 15 € réduit</dd>
            </dl>
          </div>
        </div>
      </section>

      {/* Offres */}
      <section id="offres" className="section" data-entre>
        <p className="label">Nos offres</p>
        <h2 className="titre-section">En groupe, en entreprise, ou seul à seul.</h2>
        <div className="offres">
          {offres.map((o, i) => (
            <details key={o.titre} className="offre">
              <summary>
                <span className="numero">{String(i + 1).padStart(2, '0')}</span>
                <span className="titre-ligne">{o.titre}</span>
                <span className="plus" aria-hidden="true" />
              </summary>
              <div className="offre-corps">
                <img src={o.image} alt="" loading="lazy" />
                <div>
                  <p className="texte">{o.texte}</p>
                  <ul className="details">
                    {o.details.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                </div>
              </div>
            </details>
          ))}
          <Link href="/accompagnement-individuel" className="offre offre-lien">
            <span className="numero">{String(offres.length + 1).padStart(2, '0')}</span>
            <span className="titre-ligne">Accompagnement individuel</span>
            <span className="fleche" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Fondateurs */}
      <section id="fondateurs" className="section" data-entre>
        <p className="label">Les fondateurs</p>
        <div className="fondateurs">
          {fondateurs.map((f) => (
            <article key={f.nom}>
              <div className="cadre" data-net>
                <img src={f.photo} alt={f.nom} loading="lazy" />
              </div>
              <h3 className="titre-ligne">{f.nom}</h3>
              <p className="texte">{f.texte}</p>
              <a href={f.linkedin} target="_blank" rel="noopener noreferrer" className="action">
                LinkedIn
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Galerie */}
      <section id="galerie" className="section section--large" data-entre>
        <p className="label">Galerie</p>
        <div className="galerie">
          {galerie.map((src, i) => (
            <img key={src} src={src} alt={`Haut et Fort, photo ${i + 1}`} loading="lazy" />
          ))}
        </div>
      </section>
    </main>
  );
}
