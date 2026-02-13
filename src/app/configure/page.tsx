"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { amiridCharger } from "@/data/products";
import { useCart } from "@/context/CartContext";
import type { ProductColor, PowerOption, Accessory } from "@/data/products";

export default function ConfigurePage() {
  const product = amiridCharger;
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product.colors[0]
  );
  const [selectedPower, setSelectedPower] = useState<PowerOption>(
    product.powerOptions[0]
  );
  const [selectedAccessories, setSelectedAccessories] = useState<Accessory[]>(
    []
  );
  const [step, setStep] = useState(1);

  const toggleAccessory = (accessory: Accessory) => {
    setSelectedAccessories((prev) =>
      prev.find((a) => a.id === accessory.id)
        ? prev.filter((a) => a.id !== accessory.id)
        : [...prev, accessory]
    );
  };

  const accessoriesTotal = selectedAccessories.reduce(
    (sum, a) => sum + a.price,
    0
  );
  const totalPrice =
    product.basePrice + selectedPower.price + accessoriesTotal;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.name,
      color: selectedColor,
      power: selectedPower,
      accessories: selectedAccessories,
      quantity: 1,
      basePrice: product.basePrice,
    });
    router.push("/checkout");
  };

  return (
    <>
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary pt-28 pb-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            Configure
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Build your Amirid Home
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-white/70">
            Choose your colour, power option, and accessories to create the
            perfect charger for your home.
          </p>
        </div>
      </section>

      <section className="bg-surface-dark py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Progress steps */}
          <div className="mb-12 flex items-center justify-center gap-2">
            {[
              { num: 1, label: "Colour" },
              { num: 2, label: "Power" },
              { num: 3, label: "Accessories" },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center gap-2">
                <button
                  onClick={() => setStep(s.num)}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                    step >= s.num
                      ? "bg-accent text-white"
                      : "bg-border text-text-muted"
                  }`}
                >
                  {step > s.num ? (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                  ) : (
                    s.num
                  )}
                </button>
                <span
                  className={`hidden text-sm font-medium sm:block ${
                    step >= s.num ? "text-primary" : "text-text-light"
                  }`}
                >
                  {s.label}
                </span>
                {i < 2 && (
                  <div
                    className={`mx-2 h-px w-12 sm:w-20 ${
                      step > s.num ? "bg-accent" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Configuration panel */}
            <div className="lg:col-span-2">
              {/* Step 1: Colour */}
              {step === 1 && (
                <div className="rounded-2xl border border-border bg-white p-8">
                  <h2 className="text-xl font-bold text-primary">
                    Choose your colour
                  </h2>
                  <p className="mt-2 text-sm text-text-muted">
                    Select from five premium finishes.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {product.colors.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => setSelectedColor(color)}
                        className={`flex flex-col items-center rounded-xl border-2 p-4 transition-all ${
                          selectedColor.value === color.value
                            ? "border-accent bg-accent/5 shadow-md shadow-accent/10"
                            : "border-border hover:border-accent/30"
                        }`}
                      >
                        <div
                          className="h-16 w-16 rounded-xl border border-border/50 shadow-sm"
                          style={{ backgroundColor: color.hex }}
                        />
                        <p className="mt-3 text-xs font-medium text-primary">
                          {color.name}
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-end">
                    <button
                      onClick={() => setStep(2)}
                      className="rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                    >
                      Next: Power Option
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Power */}
              {step === 2 && (
                <div className="rounded-2xl border border-border bg-white p-8">
                  <h2 className="text-xl font-bold text-primary">
                    Select power output
                  </h2>
                  <p className="mt-2 text-sm text-text-muted">
                    Choose the charging speed that suits your setup.
                  </p>

                  <div className="mt-8 space-y-4">
                    {product.powerOptions.map((power) => (
                      <button
                        key={power.id}
                        onClick={() => setSelectedPower(power)}
                        className={`flex w-full items-start gap-4 rounded-xl border-2 p-6 text-left transition-all ${
                          selectedPower.id === power.id
                            ? "border-accent bg-accent/5 shadow-md shadow-accent/10"
                            : "border-border hover:border-accent/30"
                        }`}
                      >
                        <div
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                            selectedPower.id === power.id
                              ? "border-accent bg-accent"
                              : "border-border"
                          }`}
                        >
                          {selectedPower.id === power.id && (
                            <div className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold text-primary">
                              {power.label}
                            </h3>
                            <p className="text-sm font-semibold text-accent">
                              {power.price === 0
                                ? "Included"
                                : `+£${power.price}`}
                            </p>
                          </div>
                          <p className="mt-1 text-sm text-text-muted">
                            {power.description}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setStep(1)}
                      className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface-dark"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                    >
                      Next: Accessories
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Accessories */}
              {step === 3 && (
                <div className="rounded-2xl border border-border bg-white p-8">
                  <h2 className="text-xl font-bold text-primary">
                    Add accessories
                  </h2>
                  <p className="mt-2 text-sm text-text-muted">
                    Optional extras to complete your charging setup.
                  </p>

                  <div className="mt-8 space-y-4">
                    {product.accessories.map((acc) => {
                      const isSelected = selectedAccessories.some(
                        (a) => a.id === acc.id
                      );
                      return (
                        <button
                          key={acc.id}
                          onClick={() => toggleAccessory(acc)}
                          className={`flex w-full items-start gap-4 rounded-xl border-2 p-6 text-left transition-all ${
                            isSelected
                              ? "border-accent bg-accent/5 shadow-md shadow-accent/10"
                              : "border-border hover:border-accent/30"
                          }`}
                        >
                          <div
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 ${
                              isSelected
                                ? "border-accent bg-accent"
                                : "border-border"
                            }`}
                          >
                            {isSelected && (
                              <svg
                                className="h-4 w-4 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M4.5 12.75l6 6 9-13.5"
                                />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="text-base font-semibold text-primary">
                                {acc.name}
                              </h3>
                              <p className="text-sm font-semibold text-accent">
                                +£{acc.price}
                              </p>
                            </div>
                            <p className="mt-1 text-sm text-text-muted">
                              {acc.description}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex justify-between">
                    <button
                      onClick={() => setStep(2)}
                      className="rounded-lg border border-border px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface-dark"
                    >
                      Back
                    </button>
                    <button
                      onClick={handleAddToCart}
                      className="rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
                    >
                      Add to Cart & Checkout
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Summary sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-border bg-white p-6">
                <h3 className="text-lg font-bold text-primary">
                  Your Configuration
                </h3>

                {/* Mini product visual */}
                <div className="mt-6 flex flex-col items-center rounded-xl bg-surface-dark p-6">
                  <div
                    className="flex h-20 w-20 items-center justify-center rounded-2xl"
                    style={{ backgroundColor: selectedColor.hex }}
                  >
                    <svg
                      className={`h-10 w-10 ${
                        selectedColor.value === "white" ||
                        selectedColor.value === "grey"
                          ? "text-primary"
                          : "text-white"
                      }`}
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
                  <p className="mt-3 text-sm font-bold text-primary">
                    {product.name}
                  </p>
                  <p className="text-xs text-text-muted">
                    {selectedColor.name}
                  </p>
                </div>

                {/* Config details */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Base price</span>
                    <span className="font-medium text-primary">
                      £{product.basePrice}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Colour</span>
                    <span className="font-medium text-primary">
                      {selectedColor.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">
                      Power ({selectedPower.label})
                    </span>
                    <span className="font-medium text-primary">
                      {selectedPower.price === 0
                        ? "Included"
                        : `+£${selectedPower.price}`}
                    </span>
                  </div>

                  {selectedAccessories.length > 0 && (
                    <>
                      <div className="border-t border-border pt-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-text-light">
                          Accessories
                        </p>
                      </div>
                      {selectedAccessories.map((acc) => (
                        <div
                          key={acc.id}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="text-text-muted">{acc.name}</span>
                          <span className="font-medium text-primary">
                            +£{acc.price}
                          </span>
                        </div>
                      ))}
                    </>
                  )}

                  <div className="border-t border-border pt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-base font-bold text-primary">
                        Total
                      </span>
                      <span className="text-xl font-bold text-accent">
                        £{totalPrice}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-center text-xs text-text-light">
                  Free delivery &middot; 5-year warranty
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
