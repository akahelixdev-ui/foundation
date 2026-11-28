import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/site";
import smaConference from "@/assets/sma-conference.jpg";
import { Dna, Activity, GraduationCap, ArrowRight, ShieldCheck, Database, HeartPulse } from "lucide-react";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programmes — Halim-Hashi Foundation" },
      { name: "description", content: "Rare disease registry, early detection & newborn screening pilots, and medical genetics education at Bangladesh Shishu Hospital and Institute." },
      { property: "og:title", content: "Programmes — Halim-Hashi Foundation" },
      { property: "og:description", content: "Building Bangladesh’s prime institute for medical genetics: three core programmes." },
    ],
  }),
  component: Programs,
});

const programs = [
  {
    num: "01",
    title: "National Rare Disease Registry",
    subtitle: "Curating Bangladeshi variants to accurately read genetic tests",
    desc: "South Asians make up only about 2% of global genetic association studies, leaving clinicians without reference data for Bangladeshi variants. We are expanding the Bangladesh Genetic Disease Database (BGDD) at SUST into a curated, national registry for rare diseases and hereditary cancer, classified to ClinGen and ACMG guidelines.",
    startingWith: "Spinal Muscular Atrophy (SMA) and Duchenne Muscular Dystrophy (DMD)",
    partners: "SUST (Prof. Jakir Hosen), Cure SMA Bangladesh, DMD Care Foundation",
    features: [
      "Open, curated national variant database",
      "ClinGen and ACMG standard variant curation",
      "Direct integration with patient organisations",
      "Natural history and patient registry studies",
    ],
  },
  {
    num: "02",
    title: "Early Detection & Screening",
    subtitle: "Carrier and newborn screening pilots to prevent late diagnoses",
    desc: "Over 10% of Bangladesh’s population carries thalassemia, yet the absence of a national screening programme leads to late diagnoses and preventable hardship. We are piloting district-level carrier and newborn screening for thalassemia and SMA, paired with professional pre- and post-test genetic counselling.",
    startingWith: "Thalassemia carrier screening and SMA newborn screening feasibility",
    partners: "Clinical teams, BMRC ethics alignment, and partner district clinics",
    features: [
      "CLSI guideline (NBS13) newborn screening standard",
      "Enhanced carrier screening protocols",
      "Accessible genetic counselling for families",
      "Long-term registry entry for confirmed cases",
    ],
  },
  {
    num: "03",
    title: "Medical Genetics Education Hub",
    subtitle: "Training clinicians and providing illustrated Bengali public education",
    desc: "Addressing the severe shortage of trained personnel in laboratory genetics and molecular pathology. Based at the clinical hub inside Bangladesh Shishu Hospital and Institute, we conduct teaching fellowships, mentor laboratories on CAP quality standards, and produce illustrated public explainers in Bengali for inherited disease and cancer awareness.",
    startingWith: "The clinical and educational hub at Bangladesh Shishu Hospital & Institute",
    partners: "Bangladesh Shishu Hospital (Dr. Shaoli Sarker), Khulna University (Prof. Asif Ahmed)",
    features: [
      "Molecular pathology & laboratory genetics curriculum",
      "CAP-model quality mentoring for local labs",
      "Illustrated Bengali patient explainers & videos",
      "Cancer awareness and early risk identification",
    ],
  },
];

function Programs() {
  return (
    <Page>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <p className="eyebrow">Our Scientific Scope</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight md:text-6xl font-display font-medium">
          Three programmes to transform medical genetics in Bangladesh.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          HHF addresses three critical healthcare gaps: missing South Asian genetic variants, absent early screening programmes, and a shortage of trained molecular pathology professionals.
        </p>
      </section>

      {/* Program Detailed Cards */}
      <section className="mx-auto mt-16 max-w-6xl px-5 space-y-12">
        {programs.map((p) => (
          <article
            key={p.num}
            className="overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-12 shadow-xs transition-all hover:border-primary/40"
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-baseline border-b border-border/60 pb-6">
              <div>
                <span className="font-display text-3xl font-semibold text-primary">{p.num}</span>
                <h2 className="mt-2 text-3xl md:text-4xl font-display font-medium text-foreground">{p.title}</h2>
                <p className="mt-1 text-sm text-primary font-medium">{p.subtitle}</p>
              </div>
              <div className="text-left md:text-right">
                <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground block">Key Partners</span>
                <span className="text-sm font-medium text-foreground/90">{p.partners}</span>
              </div>
            </div>

            <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-start">
              <div className="md:col-span-7 space-y-4">
                <p className="text-base text-foreground/85 leading-relaxed">{p.desc}</p>
                <div className="rounded-lg bg-secondary/40 p-4 border border-border/50">
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">Starts with</span>
                  <p className="mt-1 text-sm font-semibold text-foreground">{p.startingWith}</p>
                </div>
              </div>

              <div className="md:col-span-5 md:pl-6">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-3">Key Capabilities</span>
                <ul className="space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Illustrated Education & Conference Highlight */}
      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="grid items-center gap-10 rounded-2xl border border-border bg-secondary/30 p-8 md:grid-cols-12 md:p-12">
          <div className="md:col-span-6 overflow-hidden rounded-xl border border-border shadow-sm">
            <img
              src={smaConference}
              alt="Spinal Muscular Atrophy Scientific Conference in Dhaka"
              width={1024}
              height={575}
              className="w-full object-cover"
            />
          </div>
          <div className="md:col-span-6 space-y-4">
            <p className="eyebrow">Public Education & Clinical Outreach</p>
            <h2 className="text-3xl font-display font-medium text-foreground">
              Illustrated, in Bengali, and measured.
            </h2>
            <p className="text-sm text-foreground/80 leading-relaxed">
              We translate clinical genetic literacy into short, illustrated explainers in Bengali: explaining how a carrier differs from a patient, what a newborn test finds, why family history matters, and what a genetic test can and cannot reveal.
            </p>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Distributed through clinics, schools, and digital formats for health workers and patient communities.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Inquire about collaborations <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}