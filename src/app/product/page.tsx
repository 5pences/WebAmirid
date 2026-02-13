import Link from "next/link";
import { amiridCharger } from "@/data/products";

export const metadata = {
  title: "Amirid Home Charger | Product Details",
  description:
    "Explore the Amirid Home EV charger — up to 22kW fast charging, smart app control, solar compatible, and available in five colours.",
};

export default function ProductPage() {
  const product = amiridCharger;

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
                Home EV Charger
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {product.name}
              </h1>
              <p className="mt-4 text-lg text-white/70">{product.tagline}</p>
              <p className="mt-6 max-w-lg text-white/60 leading-relaxed">
                {product.description}
              </p>
              <div className="mt-8 flex items-center gap-6">
                <Link
                  href="/configure"
                  className="rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/25"
                >
                  Configure & Order
                </Link>
                <p className="text-2xl font-bold text-white">
                  From £{product.basePrice}
                </p>
              </div>
            </div>

            {/* Product visual */}
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-6 rounded-3xl bg-accent/15 blur-2xl" />
                <div className="relative flex h-[420px] w-72 flex-col items-center justify-center rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl">
                  <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-accent/10">
                    <svg
                      className="h-14 w-14 text-accent-light"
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
                  <p className="text-xl font-bold text-white">{product.name}</p>
                  <p className="mt-1 text-sm text-white/50">
                    {product.powerOptions[0].label} –{" "}
                    {product.powerOptions[product.powerOptions.length - 1].label}
                  </p>
                  <div className="mt-6 flex gap-2">
                    {product.colors.map((c) => (
                      <div
                        key={c.value}
                        className="h-5 w-5 rounded-full border border-white/20"
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                  <div className="mt-6 rounded-full bg-white/10 px-4 py-1.5 text-xs text-white/60">
                    IP65 Weatherproof
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Key Features
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
              Built for performance
            </h2>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {product.features.slice(0, 5).map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-border bg-surface-dark p-6 text-center"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <svg
                    className="h-5 w-5 text-accent"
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
                </div>
                <p className="mt-3 text-sm font-medium text-primary">
                  {feature}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {product.features.slice(5).map((feature) => (
              <div
                key={feature}
                className="rounded-2xl border border-border bg-surface-dark p-6 text-center"
              >
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <svg
                    className="h-5 w-5 text-accent"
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
                </div>
                <p className="mt-3 text-sm font-medium text-primary">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section id="specifications" className="bg-surface-dark py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Technical Details
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
              Specifications
            </h2>
          </div>

          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-white">
            {Object.entries(product.specifications).map(
              ([key, value], index) => (
                <div
                  key={key}
                  className={`flex items-center justify-between px-6 py-4 ${
                    index !== 0 ? "border-t border-border" : ""
                  }`}
                >
                  <span className="text-sm font-medium text-text-muted">
                    {key}
                  </span>
                  <span className="text-sm font-semibold text-primary">
                    {value}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Colours */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Personalise
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
              Choose your colour
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-text-muted">
              The Amirid Home charger is available in five premium finishes to
              complement any home exterior.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8">
            {product.colors.map((color) => (
              <div key={color.value} className="flex flex-col items-center">
                <div
                  className="h-24 w-24 rounded-2xl border-2 border-border shadow-sm transition-transform hover:scale-105"
                  style={{ backgroundColor: color.hex }}
                />
                <p className="mt-3 text-sm font-medium text-primary">
                  {color.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/configure"
              className="rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-dark"
            >
              Configure Your Charger
            </Link>
          </div>
        </div>
      </section>

      {/* Accessories Preview */}
      <section className="bg-surface-dark py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              Accessories
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
              Complete your setup
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.accessories.map((acc) => (
              <div
                key={acc.id}
                className="rounded-2xl border border-border bg-white p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <svg
                    className="h-6 w-6 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                </div>
                <h3 className="mt-4 text-base font-semibold text-primary">
                  {acc.name}
                </h3>
                <p className="mt-1 text-sm text-text-muted">
                  {acc.description}
                </p>
                <p className="mt-3 text-lg font-bold text-primary">
                  £{acc.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">
            Ready to get your Amirid Home?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">
            Use our configurator to customise your charger, choose your power
            option, and add accessories — all in one place.
          </p>
          <Link
            href="/configure"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-dark"
          >
            Start Configuring
          </Link>
        </div>
      </section>
    </>
  );
}
