import Link from "next/link";

const features = [
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
        />
      </svg>
    ),
    title: "Up to 22kW Fast Charging",
    description:
      "Add up to 90 miles of range per hour with three-phase charging. Overnight charging has never been quicker.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
        />
      </svg>
    ),
    title: "Smart App Control",
    description:
      "Monitor and control charging remotely. Schedule sessions, track energy usage, and optimise costs from your phone.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
        />
      </svg>
    ),
    title: "Solar Compatible",
    description:
      "Integrate with your solar panels and charge your EV using your own clean energy. Reduce costs and carbon footprint.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
    title: "Safe & Certified",
    description:
      "CE, UKCA, and MID certified with IP65 weatherproof rating. Built-in safety features protect your home and vehicle.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: "Save on Energy Bills",
    description:
      "Smart scheduling charges your EV during off-peak hours automatically. Save up to 60% on your charging costs.",
  },
  {
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42"
        />
      </svg>
    ),
    title: "Beautiful Design",
    description:
      "Available in five stunning colours. The Amirid Home charger is designed to complement your home, not clutter it.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "London",
    text: "The Amirid charger is brilliant. Setup was straightforward and the app makes scheduling a doddle. My energy bills have dropped noticeably since switching to off-peak charging.",
    rating: 5,
  },
  {
    name: "James K.",
    location: "Manchester",
    text: "Sleek design and genuinely fast charging. The 22kW option is fantastic — my car is fully charged in a couple of hours. Best charger I've owned.",
    rating: 5,
  },
  {
    name: "Priya L.",
    location: "Birmingham",
    text: "We paired ours with solar panels using the integration module. Now we charge almost entirely from our own energy. The whole family loves it.",
    rating: 5,
  },
];

const stats = [
  { value: "22kW", label: "Max Power" },
  { value: "30mi", label: "Range Per Hour (7kW)" },
  { value: "IP65", label: "Weather Rating" },
  { value: "5yr", label: "Warranty" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-light to-primary pt-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-accent blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-accent-light blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white/80 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                Now available for pre-order
              </div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Smart EV Charging,{" "}
                <span className="text-accent-light">Simplified</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
                The Amirid Home charger delivers fast, reliable charging for
                your electric vehicle. Beautifully designed, intelligently
                connected, and built to last.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/configure"
                  className="rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/25"
                >
                  Configure Yours
                </Link>
                <Link
                  href="/product"
                  className="rounded-lg border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
                >
                  Learn More
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-white/50">
                <span>From £699</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>Free delivery</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>5-year warranty</span>
              </div>
            </div>

            {/* Hero visual — charger illustration */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-accent/20 blur-2xl" />
                <div className="relative flex h-80 w-56 flex-col items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl sm:h-96 sm:w-64">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent/20">
                    <svg
                      className="h-10 w-10 text-accent-light"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                      />
                    </svg>
                  </div>
                  <p className="text-lg font-bold text-white">Amirid Home</p>
                  <p className="mt-1 text-sm text-white/50">7kW – 22kW</p>
                  <div className="mt-6 h-2 w-32 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-accent to-success" />
                  </div>
                  <p className="mt-2 text-xs text-white/40">Charging • 75%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full"
          >
            <path
              d="M0 80V30C240 0 480 60 720 40C960 20 1200 0 1440 30V80H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-surface-dark py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Everything you need in a home charger
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-text-muted">
              The Amirid Home is packed with smart features that make EV
              charging effortless, efficient, and affordable.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-border bg-white p-8 transition-all hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  {feature.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                Amirid Home
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Designed to fit your life
              </h2>
              <p className="mt-4 text-text-muted leading-relaxed">
                With its compact form factor and premium finish, the Amirid Home
                charger looks right at home on any wall. Available in five
                colours to match your style.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Universal compatibility with all EV brands",
                  "Dynamic load balancing protects your home electrics",
                  "OCPP 1.6J ready for future energy tariffs",
                  "LED status ring for at-a-glance charging info",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span className="text-sm text-text-muted">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/product"
                  className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
                >
                  View Specifications
                </Link>
                <Link
                  href="/configure"
                  className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface-dark"
                >
                  Configure & Order
                </Link>
              </div>
            </div>

            {/* Product visual */}
            <div className="flex items-center justify-center">
              <div className="relative h-96 w-full max-w-md rounded-3xl bg-gradient-to-br from-surface-dark to-surface-darker p-8">
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-border bg-white p-8">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-light">
                    <svg
                      className="h-12 w-12 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                      />
                    </svg>
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-primary">
                    Amirid Home
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">
                    Smart EV Charger
                  </p>
                  <div className="mt-6 flex gap-2">
                    {["#1a1a2e", "#f0f0f5", "#4a5568", "#2563eb", "#059669"].map(
                      (color) => (
                        <div
                          key={color}
                          className="h-6 w-6 rounded-full border border-border"
                          style={{ backgroundColor: color }}
                        />
                      )
                    )}
                  </div>
                  <p className="mt-6 text-2xl font-bold text-primary">
                    From £699
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-surface-dark py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Testimonials
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Trusted by EV drivers
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-border bg-white p-8"
              >
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <svg
                      key={i}
                      className="h-4 w-4 text-warning"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-text-muted">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-primary">{t.name}</p>
                  <p className="text-xs text-text-light">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to charge smarter?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
            Configure your Amirid Home charger today and join thousands of EV
            drivers who have made the switch to smart home charging.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/configure"
              className="rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/25"
            >
              Configure Your Charger
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
