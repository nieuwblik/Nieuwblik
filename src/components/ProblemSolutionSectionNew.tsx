import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import { LEVERTIJD } from "@/config/business";

/** Dun laagje om Reveal, zodat de aanroepen hieronder onveranderd blijven. */
const AnimatedSection = ({
    children,
    className = "",
    delay = 0
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}) => (
    <Reveal className={className} delay={delay} afstand={60}>
        {children}
    </Reveal>
);

const TIJDLIJN = [
    { stap: "Kennismaking en briefing", tekst: "We bespreken je doelen, doelgroep en wensen en leggen de planning vast." },
    { stap: "Ontwerp en feedback", tekst: "Je ziet het ontwerp en geeft feedback tot het klopt." },
    { stap: "Bouw, teksten en SEO", tekst: "We bouwen de site, zetten de teksten erin en richten de vindbaarheid in." },
    { stap: "Livegang en nazorg", tekst: "De site gaat live en we blijven aanspreekpunt voor hosting en aanpassingen." },
];

const problems = [
    "Mijn website ziet er verouderd of amateuristisch uit.",
    "Het kost maanden voordat mijn nieuwe site live staat.",
    "Ik weet niet hoe ik meer leads en klanten via mijn website binnenkrijg.",
    "Mijn huisstijl en branding voelen niet consistent of professioneel aan.",
    "Ik moet zelf eindeloos aanpassingen doen of freelancers constant najagen.",
    "Mijn website scoort slecht in Google en is traag op mobiel."
];

const solutions = [
    "Een eigen ontwerp op maat, geen standaardthema, dat écht bij jouw merk past.",
    `Vaste planning: een standaard website staat binnen ${LEVERTIJD.standaard} live.`,
    "Conversiegerichte websites die bezoekers omzetten in leads en klanten.",
    "Sterke, samenhangende branding & huisstijl die direct herkenbaar en krachtig overkomt.",
    "Alles uit handen: jij geeft input, wij regelen ontwerp, ontwikkeling en oplevering.",
    "SEO-geoptimaliseerd, met lichte WebP-afbeeldingen en pagina's die vanaf de server laden, voor een snelle site op elk apparaat."
];

/**
 * `wit`: de variant voor de stads- en branchepagina's, in de stijl van de
 * installateurspagina (witte achtergrond, statementkop links). De homepage houdt
 * de grijze, gecentreerde versie.
 */
export const ProblemSolutionSection = ({ wit = false }: { wit?: boolean }) => {
    return (
        <section className={`py-20 md:py-32 overflow-hidden ${wit ? "bg-background" : "bg-secondary"}`}>
            <div className={`container mx-auto ${wit ? "px-4 sm:px-6" : "px-6"}`}>

                {wit ? (
                    <div className="mb-12 max-w-4xl md:mb-16">
                        <h2 className="sectie-kop">Waar de meeste websites klanten laten liggen</h2>
                        <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">
                            De bekende fouten naast elkaar, en hoe Nieuwblik ze voorkomt.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Main Title */}
                        <AnimatedSection delay={0.1} className="text-center mb-4">
                            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-bold leading-[1.15] tracking-tight max-w-4xl mx-auto">
                                Waar de meeste websites klanten laten liggen
                            </h2>
                        </AnimatedSection>

                        {/* Subtitle */}
                        <AnimatedSection delay={0.15} className="text-center mb-12 md:mb-16">
                            <p className="text-lg md:text-xl text-muted-foreground font-light max-w-3xl mx-auto leading-relaxed">
                                De bekende fouten naast elkaar, en hoe Nieuwblik ze voorkomt.
                            </p>
                        </AnimatedSection>
                    </>
                )}

                {/* Two Columns */}
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 ${wit ? "" : "max-w-6xl mx-auto"}`}>
                    {/* Left Column - Problems */}
                    <AnimatedSection delay={0.2}>
                        <div className="pt-6 md:pt-8 lg:pt-10 space-y-0">
                            {/* Column Header */}
                            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6 md:mb-8">
                                Probleem bij Ondernemers
                            </h3>

                            {/* Problem List */}
                            <ul className="space-y-4 md:space-y-5">
                                {problems.map((problem, index) => (
                                    <Reveal as="li" key={index} className="flex items-start gap-3 md:gap-4" from="links" afstand={20}>
                                        <span
                                            className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 flex items-center justify-center mt-0.5 text-base md:text-lg font-bold"
                                            style={{ color: '#E63946' }}
                                        >
                                            ×
                                        </span>
                                        <span className="text-base md:text-lg text-foreground/90 font-normal leading-relaxed">
                                            {problem}
                                        </span>
                                    </Reveal>
                                ))}
                            </ul>
                        </div>
                    </AnimatedSection>

                    {/* Right Column - Solutions */}
                    <AnimatedSection delay={0.25}>
                        <div
                            className="relative rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-10 overflow-hidden"
                            style={{
                                background: 'linear-gradient(135deg, hsl(160 84% 14%) 0%, hsl(160 84% 10%) 50%, hsl(160 70% 8%) 100%)'
                            }}
                        >
                            {/* Decorative sparkles/dots */}
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                {/* Sparkle dots */}
                                <div className="absolute top-8 right-12 w-1 h-1 bg-white/30 rounded-full animate-pulse" />
                                <div className="absolute top-16 right-24 w-1.5 h-1.5 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                                <div className="absolute bottom-20 left-8 w-1 h-1 bg-white/25 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                                <div className="absolute bottom-32 right-8 w-0.5 h-0.5 bg-white/30 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                                <div className="absolute top-1/3 left-4 w-1 h-1 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: '0.7s' }} />
                                <div className="absolute bottom-12 left-20 w-1 h-1 bg-white/15 rounded-full animate-pulse" style={{ animationDelay: '1.2s' }} />
                                <div className="absolute top-24 left-16 w-0.5 h-0.5 bg-white/25 rounded-full animate-pulse" style={{ animationDelay: '0.9s' }} />
                            </div>

                            {/* Subtle gradient overlay for depth */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-black/10" />

                            <div className="relative z-10 space-y-0">
                                {/* Column Header */}
                                <h3 className="text-xl md:text-2xl font-bold text-accent mb-6 md:mb-8" style={{ color: 'hsl(160 84% 45%)' }}>
                                    Nieuwblik Oplossing
                                </h3>

                                {/* Solution List */}
                                <ul className="space-y-4 md:space-y-5">
                                    {solutions.map((solution, index) => (
                                        <Reveal as="li" key={index} className="flex items-start gap-3 md:gap-4" from="rechts" afstand={20}>
                                            <span
                                                className="flex-shrink-0 w-5 h-5 md:w-6 md:h-6 flex items-center justify-center rounded-full mt-0.5"
                                                style={{
                                                    backgroundColor: 'hsl(160 84% 45%)',
                                                    color: 'white'
                                                }}
                                            >
                                                <Check className="w-3 h-3 md:w-3.5 md:h-3.5" strokeWidth={3} />
                                            </span>
                                            <span className="text-base md:text-lg text-white/90 font-normal leading-relaxed">
                                                {solution}
                                            </span>
                                        </Reveal>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>

                {/* Tijdlijn: wat "snel live" concreet betekent. */}
                <div className={`mt-16 md:mt-20 ${wit ? "" : "max-w-6xl mx-auto"}`}>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground">
                        Zo verloopt je project, live binnen {LEVERTIJD.standaard}
                    </h3>
                    <p className="mt-2 text-base text-muted-foreground">
                        Een Starter-website staat binnen {LEVERTIJD.starter} live, grotere projecten duren {LEVERTIJD.complex}.
                    </p>
                    <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {TIJDLIJN.map((t, i) => (
                            <li key={t.stap} className="rounded-2xl border border-border/60 bg-white p-6">
                                <span className="text-sm font-semibold" style={{ color: "hsl(160 84% 30%)" }}>Stap {i + 1}</span>
                                <p className="mt-2 font-semibold text-foreground">{t.stap}</p>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.tekst}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
};

export default ProblemSolutionSection;
