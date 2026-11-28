import { SITE_URL } from "@/config/site";
import { useParams, Link, useNavigate } from "@/lib/router-compat";
import { useEffect } from "react";
import puurMobiel2Img from "@/assets/recente-projecten/puurinharmonie-mobiel2.webp";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SEOHead from "@/components/SEOHead";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";
import CaseMockup from "@/components/CaseMockup";
import CaseToestel from "@/components/CaseToestel";
import { toestellen } from "@/data/toestellen";
import CaseTelefoon from "@/components/CaseTelefoon";
import CaseVoorNa from "@/components/CaseVoorNa";
import { caseMockups, caseTelefoons, caseVoorNa } from "@/data/caseMockups";
import { caseAfbeelding, caseBeschrijving } from "@/lib/caseMeta";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer, easings } from "@/lib/motion";
import { ExternalLink, ArrowLeft, Calendar, Target, Lightbulb } from "lucide-react";
import type { ReactNode } from "react";
import type { Project } from "@/data/projects";

/** Zet de eerste keer dat project.stadLink.tekst voorkomt om in een stille link. */
function metStadLink(tekst: string, project: Project): ReactNode {
    const link = project.stadLink;
    const plek = link ? tekst.indexOf(link.tekst) : -1;
    if (!link || plek < 0) return tekst;
    return (
        <>
            {tekst.slice(0, plek)}
            <Link to={link.naar} className="stille-link">{link.tekst}</Link>
            {tekst.slice(plek + link.tekst.length)}
        </>
    );
}
import { cn } from "@/lib/utils";

const PortfolioDetail = () => {
  // Dark CTA band: invert the fixed header while it's under it.
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();

    const project = projects.find((p) => p.slug === slug);
    const mockup = project ? caseMockups[project.slug] : undefined;
    const telefoon = project ? caseTelefoons[project.slug] : undefined;
    const voorNa = project ? caseVoorNa[project.slug] : undefined;
    // Bij de telefoonopzet staan de eerste twee alinea's boven de foto en de rest ernaast.
    const alineas = (project?.detail?.details ?? "").split("\n\n");
    const alineasBoven = alineas.slice(0, 2);
    const overigeAlineas = alineas.slice(2);

    useEffect(() => {
        if (!project) {
            // Redirect if project not found, or show 404
            // For now, let's just go back to portfolio
            const timeout = setTimeout(() => {
                if (!project) navigate("/portfolio");
            }, 3000);
            return () => clearTimeout(timeout);
        }
        return undefined;
    }, [project, navigate]);

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center font-light">
                    <p>Project niet gevonden...</p>
                    <p className="text-sm text-muted-foreground mt-2">Je wordt teruggestuurd naar de portfolio.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <SEOHead
                title={`${project.title} | Portfolio - Nieuwblik`}
                description={caseBeschrijving(project)}
                keywords={project.tags?.join(", ")}
                canonicalUrl={`${SITE_URL}/portfolio/${project.slug}`}
                ogImage={caseAfbeelding(project)}
                structuredData={{
                    "@context": "https://schema.org",
                    "@type": "CreativeWork",
                    name: project.title,
                    description: project.description,
                    image: project.image,
                    url: `${SITE_URL}/portfolio/${project.slug}`,
                    creator: { "@type": "Organization", name: "Nieuwblik", url: SITE_URL },
                    ...(project.detail?.year ? { dateCreated: project.detail.year } : {}),
                }}
                breadcrumbs={[
                    { name: "Home", url: SITE_URL },
                    { name: "Portfolio", url: `${SITE_URL}/portfolio` },
                    { name: project.title, url: `${SITE_URL}/portfolio/${project.slug}` },
                ]}
            />

            {/* Mockup-hero: de site in een monitor of ander toestel, schermvullend (alleen als er een screenshot is) */}
            {mockup?.toestel && mockup.toestel !== "monitor" ? (
                <CaseToestel toestel={toestellen[mockup.toestel]} scherm={mockup} alt={`Website van ${project.title} op een ${["tablet", "laptop"].includes(toestellen[mockup.toestel].naam) ? toestellen[mockup.toestel].naam : "monitor"}`} />
            ) : (
                mockup && <CaseMockup scherm={mockup} alt={`Website van ${project.title} op een monitor`} />
            )}

            {/* Breadcrumb */}
            <section className={mockup ? "pt-16 pb-0" : "pt-32 pb-0"}>
                <div className="container mx-auto px-6">
                    <Breadcrumb
                        items={[
                            { label: "Portfolio", path: "/portfolio" },
                            { label: project.title, path: `/portfolio/${project.slug}` }
                        ]}
                    />
                </div>
            </section>

            {/* Hero Section */}
            <motion.section
                className="pb-20 md:pb-28 pt-8"
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
            >
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl">
                        <motion.h1
                            className="text-display mb-6"
                            variants={fadeUp}
                        >
                            {project.title}
                        </motion.h1>
                        <motion.p
                            className="text-xl md:text-2xl text-muted-foreground mb-10 font-light leading-relaxed"
                            variants={fadeUp}
                        >
                            {project.description}
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
                            <AnimatedButton to="/contact" size="lg">
                                Dit wil ik ook
                            </AnimatedButton>
                            <AnimatedButton href={project.url} size="lg" variant="outline">
                                Bekijk live website
                            </AnimatedButton>
                        </motion.div>
                    </div>
                </div>
            </motion.section>

            {/* Case met telefoonfoto: eerst een stuk tekst, dan links de foto (halve breedte, 110vh) en rechts de rest */}
            {telefoon && (
                <motion.section
                    className="border-t border-border/50 pt-20 pb-20 md:pt-28 md:pb-28"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                >
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl space-y-6">
                            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-bold font-display leading-tight">
                                Over {project.title}
                            </motion.h2>
                            <motion.div variants={fadeUp} className="space-y-6">
                                {alineasBoven.map((alinea, i) => (
                                    <p key={i} className="text-lg text-muted-foreground font-light leading-relaxed">
                                        {alinea ? metStadLink(alinea, project) : "Gegevens volgen nog..."}
                                    </p>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </motion.section>
            )}
            {/* Voor en na: oude en nieuwe site in één scherm, met een schuif ertussen */}
            {voorNa && (
                <CaseVoorNa
                    toestel={toestellen[voorNa.toestel]}
                    beelden={voorNa}
                    alt={`De oude en de nieuwe website van ${project.title}`}
                />
            )}
            {telefoon && (
                <section className="lg:flex">
                    <CaseTelefoon foto={telefoon} alt={`Mobiele website van ${project.title} op een iPhone`} />

                    <motion.div
                        className="w-full lg:w-1/2 px-6 py-20 md:px-12 lg:px-16 lg:py-32 xl:px-24"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                    >
                        <div className="max-w-[620px] space-y-16">
                            {overigeAlineas.length > 0 && (
                                <motion.div variants={fadeUp} className="space-y-6">
                                    {overigeAlineas.map((alinea, i) => (
                                        <p key={i} className="text-lg text-muted-foreground font-light leading-relaxed">
                                            {metStadLink(alinea, project)}
                                        </p>
                                    ))}
                                </motion.div>
                            )}

                            {/* Blokjes met een tussenkop en een interne link (optioneel per case) */}
                            {project.detail?.secties && project.detail.secties.length > 0 && (
                                <motion.div variants={fadeUp} className="space-y-10">
                                    {project.detail.secties.map((sectie) => (
                                        <div key={sectie.kop} className="space-y-3">
                                            <h3 className="text-2xl font-bold font-display leading-tight">{sectie.kop}</h3>
                                            <p className="text-lg text-muted-foreground font-light leading-relaxed">{sectie.tekst}</p>
                                        </div>
                                    ))}
                                    {project.detail.link && (
                                        <p className="text-lg font-light leading-relaxed">
                                            {project.detail.link.intro}{" "}
                                            <Link
                                                to={project.detail.link.naar}
                                                className="font-medium text-[hsl(var(--sw-green))] underline underline-offset-4 transition-colors hover:text-foreground"
                                            >
                                                {project.detail.link.label}
                                            </Link>
                                        </p>
                                    )}
                                </motion.div>
                            )}

                            {project.detail?.goal && (
                                <motion.div variants={fadeUp} className="space-y-4 border-t border-border/60 pt-12">
                                    <h3 className="text-2xl font-bold font-display leading-tight">Het doel</h3>
                                    <p className="text-muted-foreground font-light leading-relaxed whitespace-pre-wrap">{metStadLink(project.detail.goal, project)}</p>
                                </motion.div>
                            )}

                            {project.detail?.idea && (
                                <motion.div variants={fadeUp} className="space-y-4 border-t border-border/60 pt-12">
                                    <h3 className="text-2xl font-bold font-display leading-tight">Het idee</h3>
                                    <p className="text-muted-foreground font-light leading-relaxed whitespace-pre-wrap">{project.detail.idea}</p>
                                </motion.div>
                            )}

                            {project.detail?.year && (
                                <motion.p variants={fadeUp} className="border-t border-border/60 pt-8 text-muted-foreground font-light">
                                    Opgeleverd in {project.detail.year}
                                </motion.p>
                            )}
                        </div>
                    </motion.div>
                </section>
            )}

            {/* Case Section */}
            {!telefoon && (
            <section className="pb-32 border-t border-border/50 pt-20">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
                        {/* Sticky Left Column: Image */}
                        <div className="w-full md:w-1/2 lg:w-3/5">
                            <div className="sticky top-32">
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, ease: easings.easeOutExpo }}
                                    className="rounded-2xl overflow-hidden bg-secondary"
                                >
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-auto object-cover"
                                    />
                                </motion.div>
                            </div>
                        </div>

                        {/* Scrolling Right Column: Details */}
                        <div className="w-full md:w-1/2 lg:w-2/5 space-y-16">
                            <div className="space-y-6">
                                <h2 className="text-3xl font-bold font-display leading-tight">
                                    Over {project.title}
                                </h2>
                                <p className="text-lg text-muted-foreground font-light leading-relaxed whitespace-pre-wrap">
                                    {project.detail?.details ? metStadLink(project.detail.details, project) : "Gegevens volgen nog..."}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-12">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                                        <Calendar className="w-5 h-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold mb-2 uppercase text-sm tracking-wide">Jaar</h4>
                                        <p className="text-muted-foreground font-light">{project.detail?.year || "2024"}</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                                        <Target className="w-5 h-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold mb-2 uppercase text-sm tracking-wide">Het Doel</h4>
                                        <p className="text-muted-foreground font-light leading-relaxed">
                                            {project.detail?.goal ? metStadLink(project.detail.goal, project) : "Gegevens volgen nog..."}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                                        <Lightbulb className="w-5 h-5 text-accent" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold mb-2 uppercase text-sm tracking-wide">Het Idee</h4>
                                        <p className="text-muted-foreground font-light leading-relaxed">
                                            {project.detail?.idea || "Gegevens volgen nog..."}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Specific details could go here */}
                        </div>
                    </div>
                </div>
            </section>
            )}

            {/* Gallery Section */}
            {project.gallery && project.gallery.length > 0 && (
                <section className={cn(
                    "flex flex-col gap-0",
                    project.slug === "puur-in-harmonie" ? "pb-0" : "pb-20 md:pb-32"
                )}>
                    {project.gallery.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{
                                duration: 1,
                                ease: easings.easeOutExpo
                            }}
                            className={cn(
                                "w-full lg:h-screen overflow-hidden",
                                project.slug === "puur-in-harmonie" && index === 1 && "hidden lg:block lg:mt-32"
                            )}
                        >
                            <img
                                src={img}
                                alt={`${project.title} - ${project.category} case study afbeelding ${index + 1}`}
                                className="w-full h-auto lg:h-full object-cover object-top"
                                loading="lazy"
                            />
                        </motion.div>
                    ))}
                </section>
            )}

            {/* Clean Code Section - Puur in Harmonie */}
            {project.slug === "puur-in-harmonie" && (
                <>
                    {/* Mobile: text above image */}
                    <motion.div
                        className="block md:hidden px-6 py-12 bg-secondary/50"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                    >
                        <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-4">
                            {["Clean Code", "Webshop via Stripe"].map((tag) => (
                                <Badge key={tag} variant="outline" className="text-xs font-medium tracking-wide px-3 py-1 border-foreground/20">
                                    {tag}
                                </Badge>
                            ))}
                        </motion.div>
                        <motion.h2 className="text-2xl font-bold font-display leading-tight mb-4" variants={fadeUp}>
                            Schone code voor een puur merk: de techniek achter Puur in Harmonie
                        </motion.h2>
                        <motion.p className="text-sm text-muted-foreground font-light leading-relaxed" variants={fadeUp}>
                            Net als de visie van het merk, is deze opzet vrij van onnodige toevoegingen. Een veilige webshop via Stripe met een volledig plugin-vrije React-architectuur, overdraagbaar via GitHub en gebouwd voor compromisloze stabiliteit.
                        </motion.p>
                    </motion.div>

                    {/* Desktop: overlay on image */}
                    <div className="w-full hidden md:block bg-secondary/50">
                    <section className="relative min-h-[80vh] overflow-hidden max-w-[1920px] mx-auto">
                        {/* Image on the right */}
                        <img
                            src={puurMobiel2Img}
                            alt={`${project.title} - mobiele weergave`}
                            className="absolute right-0 top-0 h-full w-auto max-w-[55%] object-contain object-right-bottom pt-16 pr-12"
                        />
                        <motion.div
                            className="relative z-10 flex items-center h-full min-h-[80vh]"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                        >
                            <div className="container mx-auto px-6">
                                <div className="max-w-[40%]">
                                    <motion.div variants={fadeUp} className="flex flex-wrap gap-2 mb-6">
                                        {["Clean Code", "Webshop via Stripe"].map((tag) => (
                                            <Badge key={tag} variant="outline" className="text-xs font-medium tracking-wide px-3 py-1 border-foreground/20">
                                                {tag}
                                            </Badge>
                                        ))}
                                    </motion.div>
                                    <motion.h2 className="text-3xl lg:text-4xl font-bold font-display leading-tight mb-6" variants={fadeUp}>
                                        Schone code voor een puur merk: de techniek achter Puur in Harmonie
                                    </motion.h2>
                                    <motion.p className="text-base lg:text-lg text-muted-foreground font-light leading-relaxed" variants={fadeUp}>
                                        Net als de visie van het merk, is deze opzet vrij van onnodige toevoegingen. Een veilige webshop via Stripe met een volledig plugin-vrije React-architectuur, overdraagbaar via GitHub en gebouwd voor compromisloze stabiliteit.
                                    </motion.p>
                                </div>
                            </div>
                        </motion.div>
                    </section>
                    </div>
                </>
            )}

            {/* Met dank aan / Credits */}
            {project.credits && (
                <motion.section
                    className="py-20 md:py-28 border-t border-border/50"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                >
                    <div className="container mx-auto px-6">
                        <div className="max-w-3xl mx-auto text-center">
                            <motion.h2
                                className="text-3xl md:text-4xl font-bold font-display leading-tight mb-4"
                                variants={fadeUp}
                            >
                                {project.credits.intro} {project.credits.name}
                            </motion.h2>
                            <motion.p
                                className="text-lg text-muted-foreground font-light leading-relaxed mb-8"
                                variants={fadeUp}
                            >
                                Een waardevolle samenwerkingspartner die heeft bijgedragen aan de realisatie van dit project.
                            </motion.p>
                            <motion.div variants={fadeUp}>
                                <a
                                    href={project.credits.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border hover:border-accent hover:text-accent transition-colors text-sm font-medium"
                                >
                                    {project.credits.company}
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            </motion.div>
                        </div>
                    </div>
                </motion.section>
            )}

            <Footer />
        </div>
    );
};

export default PortfolioDetail;
