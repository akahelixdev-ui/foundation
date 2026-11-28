import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site";
import { Mail, Stethoscope, Users, Building2, BookOpen } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Inquiries — Halim-Hashi Foundation" },
      { name: "description", content: "Connect with the Halim-Hashi Foundation for clinical genetics collaborations, patient enrolment, and research partnerships in Bangladesh." },
      { property: "og:title", content: "Contact & Inquiries — Halim-Hashi Foundation" },
      { property: "og:description", content: "Connect with HHF regarding rare disease registries, screening pilots, and genetic education." },
    ],
  }),
  component: Contact,
});

const EMAIL = "foundation@akahelix.com";

function Contact() {
  return (
    <Page>
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <p className="eyebrow">Get in Touch</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-tight md:text-6xl font-display font-medium">
          Collaborate with our clinical and scientific team.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Whether you are a hospital clinician, a patient organisation, an academic investigator, or an international funder, we welcome your partnership.
        </p>
      </section>

      <section className="mx-auto mt-14 grid max-w-6xl gap-6 px-5 md:grid-cols-3">
        {[
          ["Clinical & Diagnostic Collaboration", "Partner with our hub at Bangladesh Shishu Hospital for rare disease diagnosis, sample handling, and genetic confirmation testing."],
          ["Patient Enrolment & Registry", "Collaborate on entering SMA, Duchenne, and rare inherited disorder cases into the curated Bangladesh Genetic Disease Database."],
          ["Curriculum & Education", "Inquire about our molecular pathology fellowship training, laboratory quality mentoring on the CAP model, and Bengali public explainers."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-xl border border-border bg-card p-8 shadow-xs">
            <h2 className="text-xl font-display font-semibold text-foreground">{t}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5">
        <div className="rounded-2xl bg-ink p-10 text-ink-foreground md:p-14">
          <p className="eyebrow text-primary">Direct Communication</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-display font-medium text-white">Write to our leadership.</h2>
          <p className="mt-4 max-w-xl text-base text-ink-foreground/75 leading-relaxed">
            All correspondence is reviewed directly by our founding team and scientific leads. We welcome inquiries regarding research grants, institutional agreements, and patient advocacy.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Mail className="h-4 w-4" />
              <span>{EMAIL}</span>
            </a>
          </div>
        </div>
      </section>
    </Page>
  );
}