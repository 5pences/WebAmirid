"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } =
    useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <>
        <section className="bg-gradient-to-br from-primary via-primary-light to-primary pt-28 pb-12">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight text-white">
              Order Confirmed
            </h1>
          </div>
        </section>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-lg px-4 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
              <svg
                className="h-10 w-10 text-success"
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
            <h2 className="mt-6 text-2xl font-bold text-primary">
              Thank you for your order!
            </h2>
            <p className="mt-4 text-text-muted">
              Your Amirid Home charger order has been placed successfully.
              You&apos;ll receive a confirmation email shortly with your order
              details and tracking information.
            </p>
            <p className="mt-2 text-sm text-text-light">
              Order reference: #AMR-{Math.random().toString(36).slice(2, 8).toUpperCase()}
            </p>
            <Link
              href="/"
              className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Return Home
            </Link>
          </div>
        </section>
      </>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <section className="bg-gradient-to-br from-primary via-primary-light to-primary pt-28 pb-12">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold tracking-tight text-white">
              Checkout
            </h1>
          </div>
        </section>
        <section className="bg-white py-20">
          <div className="mx-auto max-w-lg px-4 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-surface-dark">
              <svg
                className="h-10 w-10 text-text-light"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
            </div>
            <h2 className="mt-6 text-2xl font-bold text-primary">
              Your cart is empty
            </h2>
            <p className="mt-4 text-text-muted">
              Configure your Amirid Home charger to get started.
            </p>
            <Link
              href="/configure"
              className="mt-8 inline-block rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Configure Your Charger
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary pt-28 pb-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            Checkout
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">
            Complete your order
          </h1>
        </div>
      </section>

      <section className="bg-surface-dark py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Order form */}
            <div className="lg:col-span-2">
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                {/* Delivery details */}
                <div className="rounded-2xl border border-border bg-white p-8">
                  <h2 className="text-xl font-bold text-primary">
                    Delivery details
                  </h2>
                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-primary">
                        First name
                      </label>
                      <input
                        type="text"
                        required
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-primary">
                        Last name
                      </label>
                      <input
                        type="text"
                        required
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-primary">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-primary">
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-primary">
                        Address line 1
                      </label>
                      <input
                        type="text"
                        required
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-primary">
                        Address line 2
                      </label>
                      <input
                        type="text"
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-primary">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-primary">
                        Postcode
                      </label>
                      <input
                        type="text"
                        required
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment */}
                <div className="rounded-2xl border border-border bg-white p-8">
                  <h2 className="text-xl font-bold text-primary">
                    Payment details
                  </h2>
                  <div className="mt-6 space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-primary">
                        Card number
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="1234 5678 9012 3456"
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block text-sm font-medium text-primary">
                          Expiry date
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-primary">
                          CVC
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="123"
                          className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-primary">
                        Name on card
                      </label>
                      <input
                        type="text"
                        required
                        className="mt-1.5 w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm outline-none transition-colors focus:border-accent focus:ring-1 focus:ring-accent"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-accent px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-accent-dark"
                >
                  Place Order — £{totalPrice}
                </button>

                <p className="text-center text-xs text-text-light">
                  By placing your order, you agree to our Terms of Service and
                  Privacy Policy. Your payment is processed securely.
                </p>
              </form>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-border bg-white p-6">
                <h3 className="text-lg font-bold text-primary">
                  Order Summary
                </h3>

                <div className="mt-6 space-y-6">
                  {items.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-border bg-surface-dark p-4"
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
                          style={{ backgroundColor: item.color.hex }}
                        >
                          <svg
                            className={`h-7 w-7 ${
                              item.color.value === "white" ||
                              item.color.value === "grey"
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
                        <div className="flex-1">
                          <p className="text-sm font-bold text-primary">
                            {item.productName}
                          </p>
                          <p className="text-xs text-text-muted">
                            {item.color.name} · {item.power.label}
                          </p>
                          {item.accessories.length > 0 && (
                            <p className="mt-1 text-xs text-text-light">
                              +{" "}
                              {item.accessories.map((a) => a.name).join(", ")}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(index, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-sm hover:bg-surface-darker"
                          >
                            -
                          </button>
                          <span className="text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(index, item.quantity + 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-border text-sm hover:bg-surface-darker"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(index)}
                          className="text-xs text-error hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-border pt-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Subtotal</span>
                    <span className="font-medium text-primary">
                      £{totalPrice}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Delivery</span>
                    <span className="font-medium text-success">Free</span>
                  </div>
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

                <div className="mt-6 rounded-lg bg-surface-dark p-4">
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    <svg
                      className="h-4 w-4 text-success"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                      />
                    </svg>
                    Secure checkout &middot; SSL encrypted
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
