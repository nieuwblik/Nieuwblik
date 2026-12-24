import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Pijl from "@/components/home/Pijl";
import { projects } from "@/data/projects";
import { Link } from "@/lib/router-compat";

/**
 * Klanten met hun website en review. De zin is letterlijk uit de review bij de case (projects.ts).
 * `links`: waar de smalle uitsnede van een kaart buiten focus begint, als deel van de breedte (0 tot 0.5625), zodat de mensen
 * op de website in beeld blijven.
 */
const KLANTEN = (
  [
    ["esveld-installatie", 0.53, "heel fijn en direct contact, handelt snel en luistert niet alleen naar je wens maar neemt ook initiatief."],
    ["feigro-dakwerken", 0.5625, "Nieuwblik heeft echt een hele mooie website in elkaar gezet echt super blij mee bedankt !"],
    ["vv-madjoe", 0.5, "Als er dingen aangepast moeten worden aan de site, wordt het altijd snel geregeld. Heel blij met onze samenwerking!"],
    ["interieur-studio-laan", 0.04, "Het resultaat is prachtig geworden! Professioneel, stijlvol met mijn eigen handschrift."],
    ["rrs-royal", 0.25, "Justin is een topper altijd snel en behulpzaam!"],
    ["bushido-shop", 0.5625, "Wat een fijn bedrijf fantastisch om met deze jongens te mogen samenwerken het resultaat een prachtige website"],
    ["rodee-fashion", 0.47, "de jongens hebben het geweldig gedaan en alles was optijd ready voor de lancering."],
    ["danique-kwakman", 0.5625, "Er werd echt geluisterd naar mijn wensen en mijn visie is vertaald naar een professionele en mooie website."],
  ] as [slug: string, links: number, zin: string][]
).flatMap(([slug, links, zin]) => {
  const project = projects.find((p) => p.slug === slug);
  return project?.review ? [{ project, links, zin, naam: project.review.naam }] : [];
});
const N = KLANTEN.length;

/** De plek van klant i als klant a in focus staat: 0 is de focus, links ervan -1 en -2, rechts 1. Daarbuiten is een kaart onzichtbaar. */
const plek = (i: number, a: number) => ((i - a + N + 3) % N) - 3;

/** De case in focus is 30% groter; kaarten en review schuiven tegelijk op. De maten staan in reviews.css. */
const KlantCarousel = () => {
  const [actief, setActief] = useState(0);
  const begin = useRef<number | null>(null);
  const stap = (n: number) => setActief((a) => (a + n + N) % N);

  return (
    <div className="hp-carousel" role="group" aria-label="Klanten en hun website">
      <ul className="hp-carousel__tekst">
        {KLANTEN.map(({ project, zin, naam }, i) => (
          <li key={project.slug} data-kant={Math.sign(plek(i, actief))}>
            <blockquote>{zin}</blockquote>
            <p>
              <strong>{naam}</strong>
              <a href={project.url} target="_blank" rel="noopener noreferrer">
                {new URL(project.url).hostname.replace(/^www\./, "")}
              </a>
            </p>
          </li>
        ))}
      </ul>

      <div
        className="hp-carousel__baan"
        onTouchStart={(e) => (begin.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => {
          const weg = (e.changedTouches[0]?.clientX ?? 0) - (begin.current ?? 0);
          if (begin.current !== null && Math.abs(weg) > 40) stap(weg < 0 ? 1 : -1);
          begin.current = null;
        }}
      >
        {KLANTEN.map(({ project, links }, i) => {
          const p = plek(i, actief);
          return (
            <Link
              key={project.slug}
              to={`/portfolio/${project.slug}`}
              data-plek={p}
              style={{ "--l": links } as CSSProperties}
              draggable={false}
              aria-label={`Bekijk de case van ${project.title}`}
              aria-hidden={p !== 0}
              tabIndex={p === 0 ? undefined : -1}
              onClick={(e: MouseEvent) => {
                // Een kaart buiten focus komt eerst naar voren; pas daarna opent hij de case.
                if (p === 0) return;
                e.preventDefault();
                setActief(i);
              }}
            >
              <img
                src={project.image}
                srcSet={project.imageSet}
                sizes="(max-width: 699px) 80vw, (max-width: 1099px) 56vw, 46vw"
                width={1600}
                height={1000}
                alt={`Website van ${project.title}, gemaakt door Nieuwblik`}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </Link>
          );
        })}
      </div>

      <div className="hp-carousel__knoppen">
        <button type="button" aria-label="Vorige klant" onClick={() => stap(-1)}>
          <Pijl />
        </button>
        <button type="button" aria-label="Volgende klant" onClick={() => stap(1)}>
          <Pijl />
        </button>
      </div>
    </div>
  );
};

export default KlantCarousel;
