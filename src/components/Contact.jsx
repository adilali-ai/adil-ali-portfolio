"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Website Development",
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
    <section id="contact" className="bg-[#F8F7F3] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Direct Contact & WhatsApp */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A227]">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F2040] sm:text-4xl">
                Let&apos;s Discuss Your Next Project.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#526077]">
                Share your goals, timeline, or automation challenge. I respond to all
                international inquiries within one business day.
              </p>

              {/* Prominent WhatsApp CTA */}
              <div className="mt-8">
                <a
                  href="https://wa.me/923475141026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#0F2040] px-6 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#193362] sm:w-auto"
                >
                  <svg
                    className="h-5 w-5 text-[#C9A227]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Message on WhatsApp (+923475141026)
                </a>
              </div>

              {/* Direct Details Card */}
              <div className="mt-8 space-y-4 rounded-2xl border border-[#0F2040]/10 bg-white p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#526077]">
                    Email
                  </p>
                  <a
                    href="mailto:adilpst2020@gmail.com"
                    className="mt-1 inline-block text-sm font-semibold text-[#0F2040] transition-colors duration-300 hover:text-[#C9A227]"
                  >
                    adilpst2020@gmail.com
                  </a>
                </div>
                <div className="border-t border-[#0F2040]/8 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#526077]">
                    WhatsApp / Direct
                  </p>
                  <a
                    href="https://wa.me/923475141026"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm font-semibold text-[#0F2040] transition-colors duration-300 hover:text-[#C9A227]"
                  >
                    +923475141026
                  </a>
                </div>
                <div className="border-t border-[#0F2040]/8 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#526077]">
                    Location &amp; Coverage
                  </p>
                  <p className="mt-1 text-sm text-[#0F2040]">
                    Pakistan · Serving USA, UK, UAE &amp; Global Clients
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Project Inquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#0F2040]/10 bg-white p-7 shadow-[0_14px_40px_rgba(15,32,64,0.05)] sm:p-9"
              >
                <h3 className="text-xl font-semibold text-[#0F2040]">
                  Send a Project Brief
                </h3>
                <p className="mt-1.5 text-sm text-[#526077]">
                  Fill out the form below to open a pre-filled inquiry or reach out
                  directly via WhatsApp.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0F2040]"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="mt-2 w-full rounded-lg border border-[#0F2040]/15 bg-[#F8F7F3] px-4 py-3 text-sm text-[#0F2040] placeholder:text-[#526077]/60 focus:border-[#C9A227] focus:bg-white focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0F2040]"
                    >
                      Work Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@company.com"
                      className="mt-2 w-full rounded-lg border border-[#0F2040]/15 bg-[#F8F7F3] px-4 py-3 text-sm text-[#0F2040] placeholder:text-[#526077]/60 focus:border-[#C9A227] focus:bg-white focus:outline-none transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="service"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0F2040]"
                  >
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-[#0F2040]/15 bg-[#F8F7F3] px-4 py-3 text-sm text-[#0F2040] focus:border-[#C9A227] focus:bg-white focus:outline-none transition-colors duration-200"
                  >
                    <option value="Website Development">Website Development</option>
                    <option value="SaaS Building">SaaS Building</option>
                    <option value="AI Video Creation">AI Video Creation</option>
                    <option value="Workflow Automation">Workflow Automation</option>
                    <option value="Full Digital Package">Full Digital Package</option>
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0F2040]"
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
                    className="mt-2 w-full resize-none rounded-lg border border-[#0F2040]/15 bg-[#F8F7F3] px-4 py-3 text-sm text-[#0F2040] placeholder:text-[#526077]/60 focus:border-[#C9A227] focus:bg-white focus:outline-none transition-colors duration-200"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-lg bg-[#0F2040] px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#193362] cursor-pointer"
                  >
                    Send Inquiry
                  </button>

                  {submitted && (
                    <p className="text-xs font-medium text-[#0F2040]">
                      Email client opened — or message directly on{" "}
                      <a
                        href="https://wa.me/923475141026"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#C9A227] underline-offset-4"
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
