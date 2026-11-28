import { createFileRoute } from "@tanstack/react-router";
import { Page } from "@/components/site";
import halima from "@/assets/halima.jpg";
import { FamilyTree } from "@/components/family-tree";
import { Heart, Stethoscope, BookOpen, Users, Compass } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Origins & Story — Halim-Hashi Foundation" },
      { name: "description", content: "The origins of HHF: established by the three children of Dr. Khan Abdul Halim and Nurunnahar Begum Hashi to bring medical genetics home to Bangladesh." },
      { property: "og:title", content: "Our Origins & Story — Halim-Hashi Foundation" },
      { property: "og:description", content: "Honouring a father's life of medical service and a mother's devotion to education." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Page>
      {/* Title */}
      <section className="mx-auto max-w-4xl px-5 pt-20">
        <p className="eyebrow">Our Origins</p>
        <h1 className="mt-4 text-4xl leading-tight md:text-6xl font-display font-medium">
          A life of medical service, a mother’s guidance, and a home with an open door.
        </h1>
        <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
          The Halim-Hashi Foundation (HHF) is a family foundation established by the three children of Dr. Khan Abdul Halim and the late Nurunnahar Begum Hashi (1946–2025). It bears both their names because it grows from what each of them gave.
        </p>
      </section>

      {/* Main Narrative with Mother's Photo */}
      <section className="mx-auto mt-16 grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-border shadow-md">
            <img
              src={halima}
              alt="Nurunnahar Begum Hashi (1946–2025)"
              width={1008}
              height={1264}
              className="w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Nurunnahar Begum Hashi (1946–2025). Her attention gave us direction; her home gave warmth to all who came.
          </p>
        </div>

        <div className="space-y-6 text-base leading-relaxed text-foreground/85 md:col-span-7">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-foreground">
            Our Father, Dr. Khan Abdul Halim
          </h2>
          <p>
            Our father is a physician and a graduate of Dhaka Medical College (DMC), one of the oldest and most respected medical institutions in Bangladesh. His student years ran through the Liberation War of 1971. He took part in that national struggle and completed his medical degree in the same pivotal years in which the country itself was born.
          </p>
          <p>
            He practised briefly in Bangladesh and then, in the early 1980s, left to work as a doctor in Libya. The family moved with him, and we three siblings grew up abroad. Decades later, when our parents decided it was time, we returned home. His medical career paid for a comfortable life and for our schooling. But it also did something far less visible: it showed us, year after year, that a profession is a way of being useful to other people.
          </p>

          <h2 className="pt-4 font-display text-2xl md:text-3xl font-semibold text-foreground">
            Our Mother, Nurunnahar Begum Hashi (1946–2025)
          </h2>
          <p>
            Our mother was the centre of our home. Wherever we lived, her eye was always on us: on our studies, our conduct, and the kind of people we were becoming. Our father's income gave us comfort; our mother's attention gave us direction.
          </p>
          <p>
            It was under her guidance and her philosophy that each of us built the life we stand in today. She believed that education is what lets a person stand on their own feet, and that whatever one gains is meant to be shared. She did not teach this by instruction. She taught it by how she ran her household. She passed away in 2025, and this Foundation is our way of keeping her philosophy at work in the world.
          </p>
        </div>
      </section>

      {/* A Home with an Open Door */}
      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="rounded-2xl border border-border bg-secondary/30 p-8 md:p-12">
          <p className="eyebrow">The Khulna Home</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-display font-medium">A home with an open door.</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 text-base text-foreground/85 leading-relaxed">
            <p>
              One rule held throughout our lives: no one left our home without first sharing a meal with us. Guests, relatives, and people who came only for a moment all sat at the same table.
            </p>
            <p>
              Our father was the only doctor in our entire extended family. Relatives from all across Khulna came to our home for medical advice, treatment, or simply because they needed somewhere to stay — and many stayed with us for as long as they needed. In all those years, we never once saw our parents unhappy or unwilling to serve someone in need. They treated having a full house as a blessing, not a burden. That is the picture of our parents we carry, and it is where this Foundation begins.
            </p>
          </div>
        </div>
      </section>

      {/* The Pedigree Chart */}
      <section id="family" className="mx-auto mt-24 max-w-6xl scroll-mt-24 px-5">
        <div className="mb-6">
          <p className="eyebrow">Genetic Lineage & Pedigree</p>
          <h2 className="mt-2 text-3xl font-display font-medium">Family Pedigree Chart</h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
            A representation of our family's genetic lineage, highlighting the clinical precision and genetic heritage that informs our foundation's work in medical genetics.
          </p>
        </div>
        <FamilyTree />
      </section>

      {/* Why We Established the Foundation & Commitments */}
      <section className="mx-auto mt-24 max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="eyebrow">Our Purpose</p>
          <h2 className="mt-3 text-3xl md:text-4xl font-display font-medium">Why we established HHF</h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            We are the direct result of our parents' choices. What our parents did within one household in Khulna, we want to do more widely across Bangladesh:
          </p>
        </div>

        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          <li className="rounded-xl border border-border bg-card p-6 shadow-xs">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BookOpen className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-display font-semibold">1. Education</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              We believe, as our mother did, that education is the most lasting help one person can give another. Promoting medical genetics education, training local pathologists, and public awareness is our first purpose.
            </p>
          </li>

          <li className="rounded-xl border border-border bg-card p-6 shadow-xs">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Stethoscope className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-display font-semibold">2. Help by Whatever Means</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Our parents never waited for the perfect way to help. They used what was in front of them — a meal, a bed, a doctor’s time, a word of guidance. We use what they gave us: our clinical education, means, and international expertise.
            </p>
          </li>

          <li className="rounded-xl border border-border bg-card p-6 shadow-xs">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-xl font-display font-semibold">3. Bringing Knowledge Home</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Building an independent, permanent institute for medical genetics so that clinical expertise gained in international institutions comes home to Bangladesh in an organised, self-sustaining structure.
            </p>
          </li>
        </ul>
      </section>
    </Page>
  );
}