import { useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Pijl from "@/components/home/Pijl";
import { projects } from "@/data/projects";
import { Link } from "@/lib/router-compat";
import esveldInstallatie from "@/assets/cases/klant-esveld-installatie.webp";
import esveldInstallatieSet from "@/assets/cases/klant-esveld-installatie.webp?w=480;800;1200;1600&format=webp&as=srcset";
import feigroDakwerken from "@/assets/cases/klant-feigro-dakwerken.webp";
import feigroDakwerkenSet from "@/assets/cases/klant-feigro-dakwerken.webp?w=480;800;1200;1600&format=webp&as=srcset";
import vvMadjoe from "@/assets/cases/klant-vv-madjoe.webp";
import vvMadjoeSet from "@/assets/cases/klant-vv-madjoe.webp?w=480;800;1200;1600&format=webp&as=srcset";
import interieurStudioLaan from "@/assets/cases/klant-interieur-studio-laan.webp";
import interieurStudioLaanSet from "@/assets/cases/klant-interieur-studio-laan.webp?w=480;800;1200;1600&format=webp&as=srcset";
import rrsRoyal from "@/assets/cases/klant-rrs-royal.webp";
import rrsRoyalSet from "@/assets/cases/klant-rrs-royal.webp?w=480;800;1200;1600&format=webp&as=srcset";
import bushidoShop from "@/assets/cases/klant-bushido-shop.webp";
import bushidoShopSet from "@/assets/cases/klant-bushido-shop.webp?w=480;800;1200;1600&format=webp&as=srcset";
import rodeeFashion from "@/assets/cases/klant-rodee-fashion.webp";
import rodeeFashionSet from "@/assets/cases/klant-rodee-fashion.webp?w=480;800;1200;1600&format=webp&as=srcset";
import daniqueKwakman from "@/assets/cases/klant-danique-kwakman.webp";
import daniqueKwakmanSet from "@/assets/cases/klant-danique-kwakman.webp?w=480;800;1200;1600&format=webp&as=srcset";

/**
 * Klanten met hun website en review. De zin is letterlijk uit de Google-review bij de case (projects.ts), allemaal met 5 sterren.
 * Het beeld is de foto boven aan de casepagina (klant-*.webp: een opname van die hero, bijgesneden op 1600×1000).
 * `links`: waar de smalle uitsnede van een kaart buiten focus begint, als deel van de breedte (0 tot 0.5625).
 */
const KLANTEN = (
  [
    ["esveld-installatie", esveldInstallatie, esveldInstallatieSet, 0.39, "heel fijn en direct contact, handelt snel en luistert niet alleen naar je wens maar neemt ook initiatief."],
    ["feigro-dakwerken", feigroDakwerken, feigroDakwerkenSet, 0.29, "Nieuwblik heeft echt een hele mooie website in elkaar gezet echt super blij mee bedankt !"],
    ["vv-madjoe", vvMadjoe, vvMadjoeSet, 0.37, "Als er dingen aangepast moeten worden aan de site, wordt het altijd snel geregeld. Heel blij met onze samenwerking!"],
    ["interieur-studio-laan", interieurStudioLaan, interieurStudioLaanSet, 0.26, "Het resultaat is prachtig geworden! Professioneel, stijlvol met mijn eigen handschrift."],
    ["rrs-royal", rrsRoyal, rrsRoyalSet, 0.35, "Justin is een topper altijd snel en behulpzaam!"],
    ["bushido-shop", bushidoShop, bushidoShopSet, 0.385, "Wat een fijn bedrijf fantastisch om met deze jongens te mogen samenwerken het resultaat een prachtige website"],
    ["rodee-fashion", rodeeFashion, rodeeFashionSet, 0.27, "de jongens hebben het geweldig gedaan en alles was optijd ready voor de lancering."],
    ["danique-kwakman", daniqueKwakman, daniqueKwakmanSet, 0.37, "Er werd echt geluisterd naar mijn wensen en mijn visie is vertaald naar een professionele en mooie website."],
  ] as [slug: string, beeld: string, beeldSet: string, links: number, zin: string][]
).flatMap(([slug, beeld, beeldSet, links, zin]) => {
  const project = projects.find((p) => p.slug === slug);
  return project?.review ? [{ project, beeld, beeldSet, links, zin, naam: project.review.naam }] : [];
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
            <div>
              <span className="hp-carousel__google">
                <span className="hp-carousel__sterren" role="img" aria-label="5 sterren op Google" />
                <span className="review-g" aria-hidden="true" />
              </span>
              <blockquote>{`“${zin.charAt(0).toUpperCase()}${zin.slice(1)}”`}</blockquote>
            </div>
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
        {KLANTEN.map(({ project, beeld, beeldSet, links }, i) => {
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
                src={beeld}
                srcSet={beeldSet}
                sizes="(max-width: 699px) 80vw, (max-width: 1099px) 56vw, 46vw"
                width={1600}
                height={1000}
                alt={project.alts?.hero ?? `Website van ${project.title}, gemaakt door Nieuwblik`}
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
