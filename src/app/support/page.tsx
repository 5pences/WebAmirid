"use client";

import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    question: "How long does installation take?",
    answer:
      "A typical installation takes 2-4 hours by a certified electrician. This includes mounting the charger, running the cable from your consumer unit, and testing. We recommend using an OZEV-approved installer to ensure compliance and eligibility for any available government grants.",
  },
  {
    question: "Is the Amirid Home compatible with my electric vehicle?",
    answer:
      "Yes. The Amirid Home uses a universal Type 2 connector (IEC 62196), which is compatible with all modern electric and plug-in hybrid vehicles sold in the UK and Europe, including Tesla (with the included adapter or CCS-compatible models).",
  },
  {
    question: "What is the difference between 7kW and 22kW charging?",
    answer:
      "The 7kW option works on a standard single-phase electricity supply (most UK homes) and adds approximately 30 miles of range per hour. The 22kW option requires a three-phase supply and can add up to 90 miles of range per hour. Your vehicle must also support 22kW AC charging to benefit from the faster speed.",
  },
  {
    question: "Can I use the charger with solar panels?",
    answer:
      "Yes. With our optional Solar Integration Module accessory, the Amirid Home can connect to your solar PV system and prioritise charging from your self-generated energy, reducing costs and maximising your green energy usage.",
  },
  {
    question: "What does the warranty cover?",
    answer:
      "Our standard 5-year warranty covers manufacturing defects, component failures, and software issues. It does not cover physical damage from misuse, incorrect installation, or wear and tear on the charging cable. You can extend coverage to 8 years with our Extended Warranty accessory.",
  },
  {
    question: "How do I control the charger remotely?",
    answer:
      "Download the Amirid app (available on iOS and Android). Connect your charger via Wi-Fi during setup, and you can then monitor charging status, schedule sessions, view energy usage history, and control the charger from anywhere.",
  },
  {
    question: "Do I need planning permission to install a home charger?",
    answer:
      "In most cases, no. Home EV charger installations fall under permitted development rights. However, if your property is listed or in a conservation area, you may need to check with your local planning authority.",
  },
  {
    question: "What happens if there is a power cut during charging?",
    answer:
      "The Amirid Home charger will safely stop charging and resume automatically when power is restored, based on your scheduled settings. All safety circuits are designed to handle power interruptions without risk to your vehicle.",
  },
];

const supportCategories = [
  {
    title: "Installation",
    description: "Guides and advice for installing your Amirid charger.",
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
          d="M11.42 15.17l-5.384 3.079A1.125 1.125 0 014.75 17.2V6.8c0-.867.94-1.41 1.706-.975l5.384 3.079M15.75 4.5l3 3-3 3"
        />
      </svg>
    ),
  },
  {
    title: "App & Connectivity",
    description: "Help with the Amirid app, Wi-Fi setup, and Bluetooth.",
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
  },
  {
    title: "Troubleshooting",
    description: "Resolve common issues with your charger.",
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
          d="M11.42 15.17l-5.384 3.079A1.125 1.125 0 014.75 17.2V6.8c0-.867.94-1.41 1.706-.975l5.384 3.079m7.83-4.579a4.5 4.5 0 010 9m0-9v9"
        />
      </svg>
    ),
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary pt-28 pb-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            Support
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            How can we help?
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/70">
            Find answers to common questions, get installation guidance, or
            reach out to our support team.
          </p>
        </div>
      </section>

      {/* Support Categories */}
      <section id="installation" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {supportCategories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-border bg-surface-dark p-8 transition-all hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  {cat.icon}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-primary">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface-dark py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-12 space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-border bg-white"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-primary">
                    {faq.question}
                  </span>
                  <svg
                    className={`h-5 w-5 shrink-0 text-text-light transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="border-t border-border px-6 py-4">
                    <p className="text-sm leading-relaxed text-text-muted">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warranty */}
      <section id="warranty" className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Warranty
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
            Peace of mind, guaranteed
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-text-muted">
            Every Amirid Home charger comes with a comprehensive 5-year
            manufacturer warranty. Extend to 8 years with our Extended Warranty
            accessory. Our warranty covers manufacturing defects, component
            failures, and software issues.
          </p>
        </div>
      </section>

      {/* Returns */}
      <section id="returns" className="bg-surface-dark py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Returns
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary">
            30-day returns policy
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-text-muted">
            Not satisfied? Return your Amirid Home charger within 30 days of
            delivery for a full refund. The charger must be in its original
            packaging and unused. Contact our support team to initiate a return.
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-primary py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">
            Still need help?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">
            Our support team is here to assist you with any questions or issues.
            Get in touch and we&apos;ll respond within 24 hours.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-accent-dark"
          >
            Contact Support
          </Link>
        </div>
      </section>
    </>
  );
}
