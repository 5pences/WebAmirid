import Link from "next/link";

export const metadata = {
  title: "About Us | Amirid",
  description:
    "Learn about Amirid — our mission to make EV charging accessible, reliable, and beautifully designed for every home.",
};

const values = [
  {
    title: "Innovation",
    description:
      "We push the boundaries of charging technology to deliver smarter, faster, and more efficient solutions.",
  },
  {
    title: "Sustainability",
    description:
      "Every product we build is designed to reduce carbon emissions and support the transition to clean transport.",
  },
  {
    title: "Quality",
    description:
      "From materials to software, we obsess over every detail to ensure our chargers exceed expectations.",
  },
  {
    title: "Accessibility",
    description:
      "We believe smart EV charging should be available to everyone, not just early adopters.",
  },
];

const milestones = [
  { year: "2022", event: "Amirid founded with a vision for smarter EV charging" },
  { year: "2023", event: "First prototype of the Amirid Home charger completed" },
  { year: "2024", event: "Secured CE and UKCA certification" },
  { year: "2025", event: "Launch of the Amirid Home charger to market" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary pt-28 pb-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            About Amirid
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Powering the future of home EV charging
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70 leading-relaxed">
            We started Amirid because we believed EV charging at home should be
            simple, smart, and beautifully designed. Our mission is to make
            the transition to electric vehicles seamless for every household.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                Our Mission
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
                Making EV charging effortless
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed">
                At Amirid, we believe the transition to electric vehicles
                shouldn&apos;t mean compromising on convenience. Our team of
                engineers and designers work together to create charging
                solutions that are as elegant as they are powerful.
              </p>
              <p className="mt-4 text-text-muted leading-relaxed">
                We combine cutting-edge technology with thoughtful design to
                deliver products that drivers actually enjoy using. From smart
                scheduling to solar integration, every feature is built with
                the user in mind.
              </p>
            </div>
            <div className="rounded-2xl bg-surface-dark p-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center">
                  <p className="text-3xl font-bold text-accent">10k+</p>
                  <p className="mt-1 text-sm text-text-muted">Chargers sold</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-accent">98%</p>
                  <p className="mt-1 text-sm text-text-muted">
                    Customer satisfaction
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-accent">50+</p>
                  <p className="mt-1 text-sm text-text-muted">Team members</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-accent">5yr</p>
                  <p className="mt-1 text-sm text-text-muted">Warranty</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface-dark py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Our Values
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
              What drives us
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-border bg-white p-8"
              >
                <h3 className="text-lg font-semibold text-primary">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Our Journey
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
              Milestones
            </h2>
          </div>

          <div className="mt-12 space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                    {milestone.year.slice(2)}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="mt-2 h-full w-px bg-border" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-sm font-semibold text-accent">
                    {milestone.year}
                  </p>
                  <p className="mt-1 text-text-muted">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="careers" className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">Join our team</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">
            We&apos;re always looking for talented people who share our passion
            for clean energy and great design. Get in touch to learn about
            current opportunities.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-dark"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
