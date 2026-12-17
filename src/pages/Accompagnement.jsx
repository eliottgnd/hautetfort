import { Link } from 'react-router-dom';
import Marque from '../components/Marque';

const temps = [
  { titre: 'Écoute', texte: "On part de là où vous en êtes : vos besoins, vos blocages, vos objectifs." },
  { titre: 'Partage de connaissances', texte: 'Les clés de la prise de parole : voix, posture, regard, structure du discours.' },
  { titre: 'Exercices', texte: 'Des exercices choisis pour vous, qui challengent juste ce qu’il faut, sans jamais vous mettre en difficulté inutilement.' },
  { titre: 'Intégration', texte: 'Le temps de prendre conscience de ce qui a changé, pour le garder et le réutiliser.' },
];

const pourQui = [
  "Vous avez le trac, vous rougissez ou perdez vos moyens dès qu'il faut parler devant les autres.",
  'Vous préparez un oral : entretien, présentation, pitch, soutenance, concours, discours de mariage…',
  "Vous voulez progresser vite, à votre rythme, avant (ou en plus) d'un atelier en groupe.",
];

export default function Accompagnement() {
  return (
    <main className="page">
      <Marque />

      <header className="hero reveal">
        <p className="label">Accompagnement individuel</p>
        <h1 className="titre-hero">Une heure, rien que pour votre voix.</h1>
        <p className="chapeau">
          Des séances individuelles avec Kévin pour progresser à l'oral à votre
          rythme, dans un cadre où vous vous sentez en sécurité, même si vous
          partez de loin.
        </p>
        <p className="actions">
          <a href="#contact" className="action">Réserver une séance</a>
        </p>
      </header>

      <img className="photo-large reveal" src="/assets/images/kevin.jpeg" alt="Kévin, fondateur de Haut et Fort" />

      <section className="section reveal">
        <p className="label">Pour qui</p>
        <h2 className="titre-section">Pour celles et ceux qui n'osent pas encore.</h2>
        <ul className="liste">
          {pourQui.map((l) => <li key={l} className="texte">{l}</li>)}
        </ul>
      </section>

      <section className="section reveal">
        <p className="label">Une séance</p>
        <h2 className="titre-section">Une heure en quatre temps, bien équilibrés.</h2>
        <ol className="points">
          {temps.map((t, i) => (
            <li key={t.titre}>
              <span className="numero">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="titre-ligne">{t.titre}</h3>
              <p className="texte">{t.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section reveal">
        <p className="label">Ils en parlent</p>
        <figure className="temoignage">
          <blockquote>
            <p className="temoignage-accroche">
              « Kévin a l'art d'accompagner. Je trouve sa pédagogie impressionnante ! »
            </p>
            <p>
              Je pars de loin en éloquence. Je rigole facilement, j'ai honte et
              me sens très mal à l'aise dès qu'on me demande de faire un exercice
              que je ne maîtrise pas. Et j'avais très peur de me faire
              accompagner… Pourtant, quelques séances individuelles avec lui
              m'ont permis de faire rapidement de sacrés progrès et de me sentir
              en sécurité dans cette posture d'apprentissage.
            </p>
            <p>
              Il a l'art de challenger très justement, en sentant où se situe ma
              limite, et de me proposer les bons exercices, avec la juste
              présence pour me permettre de progresser. Sa posture
              d'accompagnement est vraiment très, très inspirante.
            </p>
            <p>
              En une heure de séance individuelle, j'ai l'impression de faire un
              véritable voyage et de découvrir de nouvelles capacités. L'heure
              d'accompagnement est très équilibrée entre temps d'écoute, temps de
              partage de connaissances, temps d'exercice et temps d'intégration.
            </p>
            <p>
              En complément, les ateliers en groupe qu'il propose et la richesse
              de l'expérience collective forment le combo parfait !
            </p>
            <p>
              Je me sens vraiment très, très chanceuse d'avoir croisé le chemin de
              Kévin. Je trouve que c'est rare de rencontrer quelqu'un d'aussi
              compétent, patient, à l'écoute, pédagogue, et qui a à la fois
              l'envie et le désir de transmettre.
            </p>
          </blockquote>
          <figcaption>Avis Google</figcaption>
        </figure>
      </section>

      <section className="section reveal">
        <p className="label">Le combo</p>
        <h2 className="titre-section">Seul pour avancer, en groupe pour s'élancer.</h2>
        <p className="texte texte--mesure">
          L'accompagnement individuel se combine très bien avec les ateliers en
          groupe : l'un donne la confiance et la technique, l'autre la richesse
          de l'expérience collective.
        </p>
        <p className="actions">
          <Link to="/#offres" className="action">Voir les ateliers</Link>
        </p>
      </section>

      <section className="section section--large reveal">
        <p className="label">En pratique</p>
        <dl className="infos">
          <dt>Format</dt>
          <dd>Séance individuelle d'une heure</dd>
          <dt>Avec</dt>
          <dd>Kévin Vavasseur</dd>
          <dt>Tarif et lieu</dt>
          <dd>Sur demande</dd>
        </dl>
        <p className="actions">
          <a href="mailto:kevinvavasseur1@gmail.com?subject=Accompagnement%20individuel" className="action">Écrire à Kévin</a>
          <a href="tel:+33680672469" className="action">06 80 67 24 69</a>
        </p>
      </section>
    </main>
  );
}
