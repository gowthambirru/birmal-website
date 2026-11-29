"use client";

import { useState } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { PageHeroBanner } from "@/components/PageHeroBanner";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    inquiryType: "Retail Household Purchase",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const compiledText = `BIRMAL Inquiry (${formData.inquiryType})\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nDetails: ${formData.message}`;
  const whatsappDispatchUrl = `https://wa.me/919912359793?text=${encodeURIComponent(
    compiledText
  )}`;
  const mailtoDispatchUrl = `mailto:${BRAND_CONFIG.contacts.corporateEmail}?subject=${encodeURIComponent(
    `BIRMAL Inquiry: ${formData.inquiryType} - ${formData.name}`
  )}&body=${encodeURIComponent(compiledText)}`;

  return (
    <div className="w-full bg-brand-canvas pb-20">
      <PageHeroBanner
        eyebrow="GET IN TOUCH"
        title="Contact BIRMAL"
        description="Ordering for your home, stocking a supermarket, or quoting commercial 5L cans? Reach our Hyderabad team directly."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column (7 cols): Interactive Dispatch Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-brand-border shadow-soft">
            {submitted ? (
              <div className="text-center py-8 space-y-5">
                <div className="w-14 h-14 rounded-full bg-brand-sage text-brand-emerald flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine">
                  Ready to Send, {formData.name}
                </h2>
                <p className="text-sm text-brand-pine-muted max-w-md mx-auto leading-relaxed">
                  Choose below to dispatch your <strong className="text-brand-pine">{formData.inquiryType}</strong> message directly to our Hyderabad desk with one tap:
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappDispatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-interactive w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 min-h-[48px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoDispatchUrl}
                    className="btn-interactive w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 min-h-[48px] rounded-full bg-brand-pine hover:bg-brand-pine-deep text-white text-xs font-extrabold uppercase tracking-wider"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email App</span>
                  </a>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        inquiryType: "Retail Household Purchase",
                        message: "",
                      });
                    }}
                    className="text-xs font-bold text-brand-pine-muted hover:text-brand-pine underline underline-offset-4 py-2"
                  >
                    Edit or write a new inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form id="dealership" onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-emerald block mb-1">
                    ONLINE INQUIRY
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-pine">
                    Send Us a Message
                  </h2>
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
                      id="contact-name"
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
                      id="contact-phone"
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
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-extrabold uppercase tracking-wider text-brand-pine mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="e.g. ramesh@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 min-h-[46px] rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-pine focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="block text-xs font-extrabold uppercase tracking-wider text-brand-pine mb-1.5"
                    >
                      Inquiry Type
                    </label>
                    <select
                      id="contact-type"
                      value={formData.inquiryType}
                      onChange={(e) =>
                        setFormData({ ...formData, inquiryType: e.target.value })
                      }
                      className="w-full px-4 min-h-[46px] rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-pine focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/25"
                    >
                      <option value="Retail Household Purchase">
                        Retail Household Purchase
                      </option>
                      <option value="Bulk Orders & Commercial Supply">
                        Bulk Orders &amp; Commercial Supply
                      </option>
                      <option value="Distributor / Dealership Inquiry">
                        Distributor / Dealership Inquiry
                      </option>
                      <option value="Customer Care & Feedback">
                        Customer Care &amp; Feedback
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-msg"
                    className="block text-xs font-extrabold uppercase tracking-wider text-brand-pine mb-1.5"
                  >
                    Message / Quantity Requirements *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    required
                    placeholder="Tell us your city, bottle sizes, or store requirements..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full p-4 rounded-xl bg-brand-canvas border border-brand-border text-sm text-brand-pine focus:outline-none focus:border-brand-emerald focus:ring-2 focus:ring-brand-emerald/25"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-interactive w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 min-h-[48px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
                >
                  <Send className="w-4 h-4" />
                  <span>Continue to Send</span>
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
                      Registered Plant &amp; Office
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
                      Customer Care &amp; Sales Desk
                    </strong>
                    <a
                      href={`tel:${BRAND_CONFIG.contacts.primaryPhone}`}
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
                      Email Communication
                    </strong>
                    <a
                      href={`mailto:${BRAND_CONFIG.contacts.email}`}
                      className="text-sm text-brand-emerald font-semibold hover:underline block"
                    >
                      {BRAND_CONFIG.contacts.email}
                    </a>
                    <a
                      href={`mailto:${BRAND_CONFIG.contacts.corporateEmail}`}
                      className="text-xs text-brand-pine-muted hover:underline block mt-0.5"
                    >
                      {BRAND_CONFIG.contacts.corporateEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-brand-pine text-xs uppercase tracking-wider mb-0.5">
                      Operating Hours
                    </strong>
                    <p className="text-sm">{BRAND_CONFIG.contacts.hours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-brand-border">
                <a
                  href={BRAND_CONFIG.marketplace.whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-interactive w-full inline-flex items-center justify-center gap-2 px-6 min-h-[46px] rounded-full bg-brand-emerald hover:bg-brand-emerald-hover text-white text-xs font-extrabold uppercase tracking-wider shadow-pill"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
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
