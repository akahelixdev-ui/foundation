import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/site";
import { ExternalLink, ShieldCheck, HeartHandshake, Sparkles, Building2, Dna, Database, Users, GraduationCap, Lock } from "lucide-react";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Team & Partners — Halim-Hashi Foundation" },
      { name: "description", content: "Our working coalition: Bangladesh Shishu Hospital, SUST, Khulna University, Cure SMA Bangladesh, DMD Care Foundation, and AKAHELIX." },
      { property: "og:title", content: "Team & Partners — Halim-Hashi Foundation" },
      { property: "og:description", content: "A collaborative coalition for medical genetics in Bangladesh." },
    ],
  }),
  component: Partners,
});

const partnersList = [
  {
    institution: "Bangladesh Shishu Hospital & Institute",
    location: "Dhaka, Bangladesh",
    role: "The Clinical & Educational Hub",
    lead: "Dr. Shaoli Sarker, Associate Professor, Paediatric Neurology",
    desc: "Serves as the central hospital hub for patient evaluation, clinical description, sample collection, and genetic confirmation testing for children with neuromuscular and inherited disorders.",
  },
  {
    institution: "Shahjalal University of Science & Technology (SUST)",
    location: "Sylhet, Bangladesh",
    role: "Database & Bioinformatics Partner",
    lead: "Prof. Mohammad Jakir Hosen, Dept. of Genetic Engineering & Biotechnology",
    desc: "Hosts and leads the Bangladesh Genetic Disease Database (BGDD), providing data curation, bioinformatics infrastructure, server hosting, and genetic counselling support.",
  },
  {
    institution: "Khulna University",
    location: "Khulna, Bangladesh",
    role: "Diagnostics, Public Health & Policy",
    lead: "Prof. Asif Ahmed, Dept. of Biotechnology & Genetic Engineering",
    desc: "Co-principal investigator leading diagnostics development, public health initiatives, medical genetics education, and national scientific policy coordination.",
  },
  {
    institution: "Cure SMA Bangladesh",
    location: "Bangladesh",
    role: "Patient Advocacy & Enrolment Partner",
    lead: "Patient Leadership Council",
    desc: "A registered charitable patient foundation dedicated to spinal muscular atrophy, partnering with HHF to enroll families, coordinate travel support, and compile national SMA patient statistics.",
  },
  {
    institution: "DMD Care Foundation",
    location: "Bangladesh",
    role: "Patient Advocacy & Enrolment Partner",
    lead: "Patient Leadership Council",
    desc: "Dedicated to Duchenne muscular dystrophy, working directly with clinical teams to identify patients, support community awareness, and enter structured registry data.",
  },
];

function Partners() {
  return (
    <Page>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <p className="eyebrow">Team & Partners</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight md:text-6xl font-display font-medium">
          A working coalition for medical genetics in Bangladesh.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          HHF’s case to international donors is a working coalition, not merely a plan: bringing together Bangladesh’s premier pediatric hospital, academic biotechnology departments, and established patient organisations.
        </p>
      </section>

      {/* Primary Sponsor: AKAHELIX */}
      <section className="mx-auto mt-16 max-w-6xl px-5">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="bg-[#0f172a] p-8 text-white md:p-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">
                  <Sparkles className="h-3.5 w-3.5" /> Principal Supporter & Founding Sponsor
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                  AKAHELIX INC.
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  High-complexity genetics laboratory planning, validation & clinical compliance · New York
                </p>
              </div>

              <a
                href="https://akahelix.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition-all hover:bg-blue-500 focus:outline-hidden"
              >
                <span>Visit akahelix.com</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <p className="mt-8 max-w-3xl text-base leading-relaxed text-slate-300">
              Led by Dr. Abul K. Azad, AKAHELIX validates and designs clinical molecular pathology laboratories across North America. To bring that standard of laboratory precision and genetic diagnosis to Bangladesh, AKAHELIX underwrites the foundation's core operational expenses, ensuring 100% of public and grant contributions go directly to patient tests, database servers, and local training.
            </p>
          </div>

          <div className="grid divide-y divide-border border-t border-border bg-card md:grid-cols-3 md:divide-x md:divide-y-0">
            <div className="p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Underwriting Operations</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Covers core governance, financial compliance, and legal administration so partner grants remain unburdened by indirect overhead.
              </p>
            </div>

            <div className="p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Dna className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Laboratory Standards</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Applies CLSI, CAP, and New York State laboratory quality benchmarks to ensure genetic testing performed in Bangladesh meets international standards.
              </p>
            </div>

            <div className="p-8">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">Curriculum & Curation</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Designing variant curation rules aligned with ClinGen/ACMG standards and mentoring local laboratory personnel in molecular diagnostics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Coalition */}
      <section className="mx-auto mt-20 max-w-6xl px-5">
        <p className="eyebrow">Academic, Clinical & Patient Partners</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-display font-medium">Our partner institutions.</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {partnersList.map((p) => (
            <div key={p.institution} className="rounded-2xl border border-border bg-card p-8 shadow-xs">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.role}</span>
              <h3 className="mt-2 text-2xl font-display font-medium text-foreground">{p.institution}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{p.location}</p>
              <div className="mt-4 border-t border-border/60 pt-3">
                <p className="text-xs font-bold text-foreground/90 uppercase tracking-wider">Lead Investigator</p>
                <p className="mt-0.5 text-sm font-semibold text-primary">{p.lead}</p>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Data and Consent Standards */}
      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="rounded-2xl border border-border bg-secondary/30 p-8 md:p-12">
          <div className="flex items-center gap-2 text-primary">
            <Lock className="h-5 w-5" />
            <span className="eyebrow">Privacy & Ethics</span>
          </div>
          <h2 className="mt-3 text-3xl font-display font-medium">
            Rigorous data and consent standards.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-foreground/85">
            HHF and its partners handle patient data and samples to one strict written standard. It follows Bangladeshi law first (the Personal Data Protection Ordinance, 2025 and BMRC ethics guidance).
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-border/80 bg-card p-5">
              <h4 className="font-semibold text-foreground text-sm">HIPAA & GINA Principles</h4>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Adopted voluntarily: genetic results are de-identified and strictly shielded from any discriminatory or employment use.
              </p>
            </div>
            <div className="rounded-xl border border-border/80 bg-card p-5">
              <h4 className="font-semibold text-foreground text-sm">CLIA, CAP & EU GDPR</h4>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Benchmark quality standards for lab testing and comprehensive consent protocols respecting individual data rights.
              </p>
            </div>
            <div className="rounded-xl border border-border/80 bg-card p-5">
              <h4 className="font-semibold text-foreground text-sm">UNESCO & WHO Standards</h4>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Compliance with UNESCO human genetic data declarations and WHO 2024 guidance on human genomic data stewardship.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}