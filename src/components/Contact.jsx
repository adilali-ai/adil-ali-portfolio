"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const inputClass =
  "mt-2 w-full min-h-11 rounded-lg border border-line bg-bg px-4 py-3 text-base text-ink placeholder:text-muted/60 focus:border-gold focus:bg-surface focus:outline-none transition-colors duration-200 sm:text-sm";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "AI Video Production",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project Inquiry: ${formData.service} — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\n\nProject Brief:\n${formData.message}`
    );
    window.location.href = `mailto:adilpst2020@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="scroll-mt-20 bg-bg py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Contact & WhatsApp */}
            <div className="min-w-0 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink break-words sm:text-4xl">
                Hire Adil Ali for Your Next AI Project
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Share your video, Shorts/Reels, social media, website or automation
                goals and timeline. Adil Ali works remotely from Pakistan and is
                available for projects worldwide.
              </p>

              {/* Prominent WhatsApp CTA */}
              <div className="mt-8">
                <a
                  href="https://wa.me/923475141026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-anim inline-flex min-h-11 w-full flex-wrap items-center justify-center gap-2 rounded-xl bg-gold px-6 py-4 text-center text-sm font-semibold leading-snug text-navy-deep transition-colors duration-300 hover:bg-gold-soft sm:w-auto sm:flex-nowrap"
                >
                  <svg
                    className="h-5 w-5 shrink-0 text-navy-deep"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="break-words">Message on WhatsApp (+923475141026)</span>
                </a>
              </div>

              {/* Direct Details Card */}
              <div className="mt-8 space-y-4 rounded-2xl border border-line bg-surface p-6">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <a
                    href="mailto:adilpst2020@gmail.com"
                    className="mt-1 inline-block min-w-0 text-sm font-semibold break-all text-ink transition-colors duration-300 hover:text-gold"
                  >
                    adilpst2020@gmail.com
                  </a>
                </div>
                <div className="min-w-0 border-t border-line pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    WhatsApp / Direct
                  </p>
                  <a
                    href="https://wa.me/923475141026"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-semibold text-ink transition-colors duration-300 hover:text-gold"
                  >
                    +923475141026
                  </a>
                </div>
                <div className="border-t border-line pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Location &amp; Coverage
                  </p>
                  <p className="mt-1 text-sm text-ink">
                    Mansehra, Pakistan · Remote projects: Pakistan, USA, UK, Canada, Australia &amp; worldwide
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Project Inquiry Form */}
            <div className="min-w-0 lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-line bg-surface p-5 shadow-[0_14px_40px_rgba(0,0,0,0.4)] sm:p-9"
              >
                <h3 className="text-xl font-semibold text-ink">
                  Send a Project Brief
                </h3>
                <p className="mt-1.5 text-sm text-muted">
                  Fill out the form below to open a pre-filled inquiry or reach out
                  directly via WhatsApp.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className={inputClass}
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-ink"
                    >
                      Work Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="service"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="AI Video Production">AI Video Production</option>
                    <option value="YouTube Shorts & Reels Production">YouTube Shorts &amp; Reels Production</option>
                    <option value="Social Media Management">Social Media Management</option>
                    <option value="Promotional Video">Promotional Video</option>
                    <option value="Portfolio / Business Website">Portfolio / Business Website</option>
                    <option value="AI Workflow & Business Automation">AI Workflow &amp; Business Automation</option>
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-ink"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your project, goals, and target timeline..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="btn-anim inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-gold px-6 py-3.5 text-sm font-semibold text-navy-deep transition-colors duration-300 hover:bg-gold-soft cursor-pointer sm:w-auto"
                  >
                    Send Inquiry
                  </button>

                  {submitted && (
                    <p className="text-xs font-medium text-ink">
                      Email client opened — or message directly on{" "}
                      <a
                        href="https://wa.me/923475141026"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-gold underline-offset-4"
                      >
                        WhatsApp
                      </a>
                      .
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
