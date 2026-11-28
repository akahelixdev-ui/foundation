import { createFileRoute, Link } from "@tanstack/react-router";
import { Page } from "@/components/site";
import smaConference from "@/assets/sma-conference.jpg";
import halima from "@/assets/halima.jpg";
import azadPortrait from "@/assets/azad-portrait.jpg";
import { ExternalLink, ArrowRight, Sparkles, Building2, Dna, ShieldCheck, BookOpen, Stethoscope, Users } from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Halim-Hashi Foundation (HHF) — Medical Genetics Institute in Bangladesh" },
      { name: "description", content: "An independent non-profit foundation building Bangladesh's prime institute for medical genetics, national rare disease registry, and early detection." },
      { property: "og:title", content: "Halim-Hashi Foundation (HHF)" },
      { property: "og:description", content: "Building Bangladesh’s prime institute for medical genetics — rare disease registry, newborn screening, and clinical education." },
    ],
  }),
  component: Index,
});

const programs = [
  {
    num: "01",
    title: "National Rare Disease Registry",
    partner: "SUST · BGDD · Patient Groups",
    desc: "Growing the Bangladesh Genetic Disease Database (BGDD) at SUST into an open, curated national registry for rare disease and hereditary cancer, starting with Spinal Muscular Atrophy (SMA) and Duchenne Muscular Dystrophy (DMD).",
  },
  {
    num: "02",
    title: "Early Detection & Screening",
    partner: "District Pilots",
    desc: "Carrier and newborn screening pilots for common inherited conditions (Thalassemia and SMA), combined with structured genetic counselling and long-term registry tracking.",
  },
  {
    num: "03",
    title: "Medical Genetics Education Hub",
    partner: "Bangladesh Shishu Hospital & Institute",
    desc: "Fellowship training in laboratory genetics and molecular pathology for clinicians and lab staff, accompanied by illustrated public genetics explainers in Bengali and cancer awareness.",
  },
];

const partners = [
  { name: "Bangladesh Shishu Hospital & Institute", role: "Clinical Hub & Paediatric Neurology (Dr. Shaoli Sarker)" },
  { name: "Shahjalal University of Science & Technology", role: "Genetic Engineering & BGDD Database Lead (Prof. Mohammad Jakir Hosen)" },
  { name: "Khulna University", role: "Biotechnology, Diagnostics & Public Health (Prof. Asif Ahmed)" },
  { name: "Cure SMA Bangladesh & DMD Care Foundation", role: "Patient Organisation Partners & Case Registry" },
];

const faqs = [
  {
    q: "What is the primary aim of the Halim-Hashi Foundation?",
    a: "HHF is building Bangladesh’s prime institute for medical genetics: an independent, non-profit institution arranged and funded through HHF so that medical genetics expertise gained abroad comes home in an organised, permanent structure.",
  },
  {
    q: "How does HHF handle patient data and genetic privacy?",
    a: "HHF and its partners adhere to a strict written standard. It complies with Bangladeshi law (Personal Data Protection Ordinance 2025 and BMRC ethics guidance) and voluntarily adopts US HIPAA Privacy & Security Rules, the US Genetic Information Nondiscrimination Act (GINA) policy against discriminatory use of genetic data, and UNESCO/WHO genome data declarations.",
  },
  {
    q: "What is HHF's legal structure in Bangladesh?",
    a: "HHF is organized as a non-profit society under the Societies Registration Act, 1860, registered with the RJSC, with oversight by the NGO Affairs Bureau under the Foreign Donations Regulation Act to hold international research grants.",
  },
  {
    q: "How does AKAHELIX support the foundation?",
    a: "AKAHELIX Inc. (New York) provides founding institutional backing, underwrites HHF's administrative and operational overhead, and contributes expertise in high-complexity clinical genetics laboratory planning and quality standards.",
  },
];

const siblings = [
  {
    name: "Abul Kalam Azad, MD, MSc, PhD",
    relation: "Brother",
    role: "Founder & Scientific Director",
    initials: "AKA",
    whatTheyDo:
      "Laboratory Director of Molecular Pathology at Montefiore/Einstein, New York. Author of the CLSI international standard for SMA newborn screening (NBS13), NIH-ClinGen variant curator, and LOVD biocurator. Oversees scientific strategy, laboratory quality standards, and clinical genetics training design.",
    message:
      "Our father showed us through his medical career that a profession is a way of being useful to other people. Having spent decades in molecular pathology abroad, HHF is how that knowledge comes home to Bangladesh in an organised, lasting way.",
    image: azadPortrait,
  },
  {
    name: "Co-Founder & Sister",
    relation: "Sister",
    role: "Co-Founder · Patient & Community Outreach",
    initials: "HHF",
    whatTheyDo:
      "Leads coordination with patient organisations including Cure SMA Bangladesh and DMD Care Foundation, helping ensure families navigating rare genetic diagnoses receive direct guidance, travel support, and compassionate counselling.",
    message:
      "Our home in Khulna was open to anyone seeking medical guidance or shelter. When a child is diagnosed with a rare inherited disorder, no parent should ever have to search for answers in the dark.",
    image: null,
  },
  {
    name: "Co-Founder & Sister",
    relation: "Sister",
    role: "Co-Founder · Educational Translation & Operations",
    initials: "HHF",
    whatTheyDo:
      "Directs the creation of accessible illustrated patient explainers in Bengali, coordinates public health and cancer awareness programmes, and supports institutional compliance across our university and hospital partnerships.",
    message:
      "Amma believed that education is what lets a person stand on their own feet. Demystifying complex genetic conditions into clear, illustrated Bengali literature carries her devotion to learning directly to families across Bangladesh.",
    image: null,
  },
];

function Index() {
  return (
    <Page>
      {/* 1. HERO SECTION */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-14 lg:grid-cols-12 md:pt-20">
        <div className="lg:col-span-5">
          <p className="eyebrow">Medical Genetics Institute · Bangladesh</p>
          <h1 className="mt-5 text-4xl leading-[1.08] md:text-5xl lg:text-6xl font-display font-medium">
            Bringing medical genetics <em className="text-primary italic font-normal">home to Bangladesh.</em>
          </h1>
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            The Halim-Hashi Foundation (HHF) is building Bangladesh’s prime independent institute for medical genetics — holding research grants, establishing the national rare disease registry, and creating the diagnostic and training hub at Bangladesh Shishu Hospital and Institute.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/programs" className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors">
              Explore our programmes
            </Link>
            <Link to="/about" className="rounded-full border border-foreground/20 px-6 py-3 font-semibold hover:border-foreground transition-colors">
              Our story & origins
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-border shadow-lg transition-all hover:shadow-xl">
            <img
              src={smaConference}
              alt="Dr. Abul Kalam Azad presenting at the Spinal Muscular Atrophy Scientific Conference in Dhaka"
              width={1024}
              height={575}
              className="w-full h-auto object-cover"
            />
          </div>
          <p className="mt-3 text-xs md:text-sm text-muted-foreground leading-relaxed">
            Spinal Muscular Atrophy (SMA) Scientific Conference, Dhaka — advancing newborn screening, genetic diagnosis, and patient care with Cure SMA Bangladesh.
          </p>
        </div>
      </section>

      {/* 2. THE FOUNDING LEGACY — DR. KHAN ABDUL HALIM & NURUNNAHAR BEGUM HASHI */}
      <section className="bg-ink text-ink-foreground py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10 shadow-lg">
              <img
                src={halima}
                alt="Nurunnahar Begum Hashi (1946–2025)"
                width={1008}
                height={1264}
                loading="lazy"
                className="w-full object-cover"
              />
            </div>
            <p className="mt-2 text-xs text-ink-foreground/60">
              Nurunnahar Begum Hashi (1946–2025), whose guidance and belief in education shaped our family.
            </p>
          </div>
          <div className="md:col-span-7 md:pl-6">
            <p className="eyebrow text-primary">Our Origins · A Home with an Open Door</p>
            <blockquote className="mt-5 font-display text-2xl leading-snug md:text-3xl text-white">
              “Education lets a person stand on their own feet, and whatever one gains is meant to be shared.”
            </blockquote>
            <p className="mt-5 text-base text-ink-foreground/80 leading-relaxed">
              HHF is a family foundation established by the three children of <strong>Dr. Khan Abdul Halim</strong>, a physician and 1971 Liberation War graduate of Dhaka Medical College who later worked in Libya, and the late <strong>Nurunnahar Begum Hashi (1946–2025)</strong>.
            </p>
            <p className="mt-4 text-base text-ink-foreground/80 leading-relaxed">
              Throughout their lives in Khulna, no one left their home without sharing a meal or receiving medical advice. This Foundation carries their inheritance beyond the family: establishing a lasting, independent scientific institution that serves the people of Bangladesh.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a href="#leadership" className="font-semibold text-primary underline-offset-4 hover:underline">
                Meet the founding siblings ↓
              </a>
              <Link to="/about" className="text-sm font-medium text-ink-foreground/80 underline-offset-4 hover:text-white hover:underline">
                Read the full family history →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. THREE CORE PROGRAMMES */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <p className="eyebrow">Core Scientific Programmes</p>
        <h2 className="mt-3 max-w-2xl text-4xl md:text-5xl font-display font-medium">
          Practical medical genetics where it is needed most.
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Closing the critical gaps in Bangladesh's healthcare: missing variant data, late diagnosis of inherited diseases, and limited molecular pathology training.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {programs.map((p) => (
            <div key={p.num} className="flex flex-col justify-between rounded-2xl border border-border bg-card p-8 shadow-xs">
              <div>
                <span className="font-display text-2xl font-semibold text-primary">{p.num}</span>
                <h3 className="mt-3 text-2xl font-display font-medium text-foreground">{p.title}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary/80">{p.partner}</p>
                <p className="mt-4 text-sm leading-relaxed text-foreground/80">{p.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60">
                <Link to="/programs" className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                  Programme details <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FOUNDING SIBLINGS & LEADERSHIP */}
      <section id="leadership" className="border-t border-border/70 bg-secondary/30 py-24 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="eyebrow">Founding Leadership</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-display font-medium">
              Led by the siblings.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Dr. Khan Abdul Halim and Nurunnahar Begum Hashi's three children founded HHF to dedicate their education, resources, and international clinical experience to the people of Bangladesh.
            </p>
          </div>

          <div className="mt-16 grid gap-12 sm:grid-cols-2 md:grid-cols-3">
            {siblings.map((sibling) => (
              <div key={sibling.name} className="flex flex-col">
                {/* Portrait */}
                <div className="relative aspect-3/4 w-full overflow-hidden rounded-2xl bg-card border border-border/70 shadow-xs">
                  {sibling.image ? (
                    <img
                      src={sibling.image}
                      alt={sibling.name}
                      width={600}
                      height={800}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-secondary/30 to-secondary/80 p-6 text-center">
                      <span className="font-display text-4xl font-light text-primary/70">
                        {sibling.initials}
                      </span>
                      <span className="mt-2 text-xs font-medium text-muted-foreground/70 tracking-wider uppercase">
                        {sibling.relation}
                      </span>
                    </div>
                  )}
                </div>

                {/* Bio info */}
                <div className="mt-5">
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    {sibling.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-primary">
                    {sibling.role}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                    {sibling.whatTheyDo}
                  </p>

                  <blockquote className="mt-4 border-l-2 border-primary/50 pl-3.5 font-display text-sm italic leading-relaxed text-muted-foreground">
                    “{sibling.message}”
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRINCIPAL SPONSOR — AKAHELIX INC. */}
      <section className="bg-ink text-ink-foreground py-20 border-y border-white/10">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-[5px] bg-blue-600 text-white shadow-xs">
                  <Dna className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Principal Supporter & Founding Partner
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-medium tracking-tight text-white md:text-4xl">
                Sustained by AKAHELIX INC.
              </h3>

              <p className="mt-4 max-w-xl text-base text-ink-foreground/75 leading-relaxed">
                Led by Dr. Abul K. Azad, AKAHELIX validates and designs high-complexity molecular pathology laboratories across North America. Their core institutional sponsorship underwrites HHF's operational and administrative base, ensuring 100% of public and research contributions fund clinical tests, registry curation, and patient navigation directly.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
                <a
                  href="https://akahelix.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  <span>Visit akahelix.com</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  to="/partners"
                  className="font-medium text-ink-foreground/80 underline-offset-4 hover:text-white hover:underline"
                >
                  View all partners and institutional links →
                </Link>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Zero Overhead Promise
                </p>
                <p className="mt-2 text-2xl font-display font-semibold text-white">
                  100% Direct Delivery
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ink-foreground/70">
                  Because AKAHELIX underwrites the foundation's administrative core, grant funding and donor contributions are spent exclusively on clinical diagnostics, patient registry curation, and educational programmes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PARTNERS WORKING COALITION */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow">A Working Coalition</p>
        <h2 className="mt-3 text-3xl md:text-4xl font-display font-medium">
          Collaborative medical institutions and patient groups.
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((p) => (
            <div key={p.name} className="rounded-xl border border-border bg-card p-6 shadow-xs">
              <Building2 className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-base font-semibold text-foreground">{p.name}</h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{p.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="border-t border-border/70 bg-card py-20">
        <div className="mx-auto max-w-4xl px-5">
          <div className="text-center">
            <p className="eyebrow">Governance & Structure</p>
            <h2 className="mt-3 text-4xl font-display font-medium">Frequently Asked Questions</h2>
            <p className="mt-2 text-muted-foreground">
              Everything you need to know about HHF's mission, governance, and genetic privacy standards.
            </p>
          </div>

          <div className="mt-12">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={faq.q} value={`item-${i}`}>
                  <AccordionTrigger className="text-left text-base font-semibold text-foreground py-5">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL TO ACTION */}
      <section className="bg-ink text-ink-foreground py-16 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <h2 className="text-3xl md:text-4xl font-display">Collaborate with HHF</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-foreground/75 leading-relaxed">
            Whether you are a clinician, academic researcher, patient organisation, or donor interested in expanding genetic diagnosis in Bangladesh, we welcome your partnership.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Get in touch with the team
            </Link>
          </div>
        </div>
      </section>
    </Page>
  );
}