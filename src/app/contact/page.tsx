"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { monthlyUsage } from "@/lib/usage";
import { enquiryTypes } from "@/config/enquiries.mjs";
import { BRAND_CONFIG } from "@/config/brand";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, ShieldCheck } from "lucide-react";

const initialForm = { name: "", phone: "", email: "", inquiryType: "general", message: "" };

function EnquiryContext({ onSelect }: { onSelect: (type: string, message: string) => void }) {
  const params = useSearchParams();
  useEffect(() => {
    const type = params.get("type") || (window.location.hash === "#dealership" ? "dealership" : "");
    if (!enquiryTypes.some((item) => item.id === type)) return;
    const pack = BRAND_CONFIG.products.find((item) => item.id === params.get("size"));
    if (type === "wholesale" && pack?.id === "5l") {
      const usage = monthlyUsage(params.get("buckets") || "", params.get("days") || "", pack);
      if (usage) {
        const quantity = usage.cans === 1 ? "one 5 L can" : `${usage.cans} × 5 L cans`;
        onSelect(type, `Please quote for ${quantity} of Birmal floor cleaner. We use about ${usage.total} buckets per month (${usage.litres} L of concentrate). Our delivery PIN code is `);
        return;
      }
    }
    const prefix = type === "wholesale" ? "Please send a wholesale quote for" : "I would like to order";
    onSelect(type, pack ? `${prefix} ${pack.name}. ` : "");
  }, [params, onSelect]);
  return null;
}

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const selectContext = useCallback((type: string, message: string) => {
    setFormData((current) => ({ ...current, inquiryType: type, message: current.message || message }));
    setStatus("idle");
    setError("");
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const website = new FormData(event.currentTarget).get("website");
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website }),
        signal: AbortSignal.timeout(30000),
      });
      if (response.status === 400 || response.status === 429) {
        setError(response.status === 429
          ? "Please wait before sending another enquiry."
          : "Check your name, phone number, email and message.");
        setStatus("idle");
        return;
      }
      if (!response.ok || !(await response.json()).ok) throw new Error();
      setStatus("sent");
      setFormData(initialForm);
    } catch {
      setStatus("idle");
      setError("We couldn’t confirm that your enquiry was sent.");
    }
  }

  return (
    <div className="w-full bg-brand-canvas pb-20">
      <PageHeroBanner
        eyebrow="GET IN TOUCH"
        title="Contact BIRMAL"
        description="Ask about a product, request a wholesale quote or get help with an order."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div data-stagger className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <Suspense fallback={null}>
            <EnquiryContext onSelect={selectContext} />
          </Suspense>
          <div id="enquiry" className="lg:col-span-7 scroll-mt-24 bg-white rounded-3xl p-6 sm:p-10 border border-brand-border shadow-soft">
            {status === "sent" ? (
              <div role="status" className="text-center py-8 space-y-5">
                <CheckCircle2 className="w-12 h-12 mx-auto text-brand-emerald" />
                <h2 className="font-display text-2xl font-bold text-brand-pine">Enquiry sent</h2>
                <p>Thank you. Our team will get back to you using the details you provided.</p>
                <button type="button" onClick={() => setStatus("idle")}
                  className="text-sm font-bold underline underline-offset-4">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form id="dealership" onSubmit={handleSubmit} className="space-y-5 scroll-mt-24" aria-busy={status === "sending"}>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine">
                  How can we help?
                </h2>
                <input type="text" name="website" className="hidden" aria-hidden="true" tabIndex={-1} autoComplete="off" />
                <div>
                  <label htmlFor="contact-type" className="block text-xs font-bold text-brand-pine mb-1.5">
                    Enquiry type
                  </label>
                  <select
                    id="contact-type"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 min-h-[46px] rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-pine focus:ring-2 focus:ring-brand-emerald"
                  >
                    {enquiryTypes.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-extrabold uppercase tracking-wider text-brand-pine mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name" maxLength={90} autoComplete="name"
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 min-h-[46px] rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-pine focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-extrabold uppercase tracking-wider text-brand-pine mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone" maxLength={26} autoComplete="tel"
                      type="tel"
                      required
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 min-h-[46px] rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-pine focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/25"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-extrabold uppercase tracking-wider text-brand-pine mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email" maxLength={254} autoComplete="email"
                      type="email"
                      required
                      placeholder="Your email address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 min-h-[46px] rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-pine focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/25"
                    />
                  </div>

                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-extrabold uppercase tracking-wider text-brand-pine mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-msg" maxLength={2500} autoComplete="off"
                    rows={4}
                    required
                    placeholder="Tell us how we can help. For orders, include your PIN code and quantity."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-4 rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-pine focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/25"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-red-800">
                    {error} You can also email{" "}
                    <a className="underline" href={`mailto:${BRAND_CONFIG.contacts.email}`}>{BRAND_CONFIG.contacts.email}</a>.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-interactive w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 min-h-[48px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === "sending" ? "Sending…" : "Send Enquiry"}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column (5 cols): Verified Hyderabad Office & Direct Contacts */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-7 border border-brand-border shadow-soft space-y-6">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-emerald block mb-1">
                  OFFICIAL HEADQUARTERS
                </span>
                <h3 className="font-display text-xl font-bold text-brand-pine">
                  {BRAND_CONFIG.companyLegalName}
                </h3>
                <p className="text-xs text-brand-pine-muted mt-0.5">
                  Manufacturing Unit — Mallapur, Hyderabad
                </p>
              </div>

              <div className="space-y-4 text-sm text-brand-pine-muted">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-brand-pine text-xs uppercase tracking-wider mb-0.5">
                      Plant &amp; office · No walk-in sales
                    </strong>
                    <p className="leading-relaxed text-xs sm:text-sm">
                      {BRAND_CONFIG.contacts.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-brand-pine text-xs uppercase tracking-wider mb-0.5">
                      Customer Care Landline
                    </strong>
                    <a
                      href={`tel:${BRAND_CONFIG.contacts.primaryPhone.replaceAll(" ", "")}`}
                      className="text-sm text-brand-pine font-bold hover:text-brand-emerald transition-colors"
                    >
                      {BRAND_CONFIG.contacts.primaryPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-brand-pine text-xs uppercase tracking-wider mb-0.5">
                      Email
                    </strong>
                    <a
                      href={`mailto:${BRAND_CONFIG.contacts.email}`}
                      className="text-sm text-brand-emerald font-semibold hover:underline block"
                    >
                      {BRAND_CONFIG.contacts.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-brand-pine text-xs uppercase tracking-wider mb-0.5">
                      Customer support hours
                    </strong>
                    <p className="text-sm">{BRAND_CONFIG.contacts.hours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-brand-border">
                <a
                  href={`mailto:${BRAND_CONFIG.contacts.email}`}
                  className="btn-interactive w-full inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Birmal</span>
                </a>
              </div>
            </div>

            {/* Statutory Registration Card */}
            <div className="p-5 rounded-2xl bg-brand-sand border border-brand-border text-xs space-y-1.5 text-brand-pine-muted">
              <div className="flex items-center gap-2 text-brand-pine font-extrabold">
                <ShieldCheck className="w-4 h-4 text-brand-emerald" />
                <span>Statutory Registrations</span>
              </div>
              <p>
                <strong className="text-brand-pine">CIN:</strong> {BRAND_CONFIG.cin}
              </p>
              <p>
                <strong className="text-brand-pine">PAN:</strong> {BRAND_CONFIG.pan}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
