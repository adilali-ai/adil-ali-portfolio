"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-gold focus:outline-none";

export default function AuditForm() {
  const [form, setForm] = useState({ name: "", email: "", website: "", goal: "" });

  function update(field) {
    return (event) => setForm((prev) => ({ ...prev, [field]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const subject = encodeURIComponent(`Free AI Website Audit request — ${form.website || form.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Website: ${form.website}`,
        "",
        "What I want from my website:",
        form.goal,
      ].join("\n")
    );
    window.location.href = `mailto:adilpst2020@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-surface-2 p-7">
      <h2 className="text-xl font-semibold text-ink">Request your free audit</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Fill this in and your email app will open with the request ready to send.
        No spam, no obligation.
      </p>
      <div className="mt-6 space-y-4">
        <input
          required
          value={form.name}
          onChange={update("name")}
          placeholder="Your name"
          className={inputClass}
          autoComplete="name"
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="Your email"
          className={inputClass}
          autoComplete="email"
        />
        <input
          required
          value={form.website}
          onChange={update("website")}
          placeholder="Your website URL (or write: no website yet)"
          className={inputClass}
          autoComplete="url"
        />
        <textarea
          value={form.goal}
          onChange={update("goal")}
          placeholder="What should your website do for you? More calls, bookings, orders…"
          rows={4}
          className={inputClass}
        />
      </div>
      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-black transition-all duration-300 hover:bg-gold-soft"
      >
        Get My Free AI Website Audit
      </button>
      <p className="mt-4 text-center text-sm text-muted">
        Prefer WhatsApp?{" "}
        <a
          href="https://wa.me/923475141026?text=Hi%20Adil%2C%20I%20want%20a%20free%20AI%20website%20audit.%20My%20website%20is%3A%20"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-gold"
        >
          Message me there
        </a>
      </p>
    </form>
  );
}
