import { useState } from "react";
import Reveal from "@/components/site/Reveal";
import { serviceOptions } from "@/lib/site-data";

const emptyForm = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  service: "Buying",
  message: "",
};

const fieldClass =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3 font-body text-[15px] text-ink placeholder:text-ink/35 focus:border-clay focus:outline-none focus:ring-0";

const labelClass =
  "block font-body text-[10px] uppercase tracking-[0.2em] text-ink/50";

export default function InquiryForm({ submit }) {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle");

  const update = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!submit || status === "sending") return;
    setStatus("sending");
    try {
      await submit(form);
      setStatus("sent");
      setForm(emptyForm);
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <Reveal className="border border-ink/15 bg-card p-6 sm:p-8">
      <h3 className="font-heading text-[1.75rem] leading-tight text-ink">Send an inquiry</h3>
      <p className="mt-2 text-[14px] leading-relaxed text-ink/60">
        Tell me what you're looking for and I'll reply personally, usually within a few hours.
      </p>

      {status === "sent" ? (
        <div className="mt-6 border border-sage/50 bg-sage/10 p-5">
          <p className="font-heading text-xl text-ink">Thank you — your note is with me.</p>
          <p className="mt-2 text-[14px] text-ink/65">
            I'll be in touch shortly. If it's urgent, call {""}
            <a href="tel:+14075550148" className="underline decoration-clay/50 underline-offset-4">
              407-555-0148
            </a>
            .
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="firstName">
                First Name
              </label>
              <input
                id="firstName"
                required
                value={form.firstName}
                onChange={update("firstName")}
                className={fieldClass}
                placeholder="Jordan"
                autoComplete="given-name"
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="lastName">
                Last Name
              </label>
              <input
                id="lastName"
                required
                value={form.lastName}
                onChange={update("lastName")}
                className={fieldClass}
                placeholder="Rivera"
                autoComplete="family-name"
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="phone">
                Phone Number
              </label>
              <input
                id="phone"
                required
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                className={fieldClass}
                placeholder="407-555-0132"
                autoComplete="tel"
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={update("email")}
                className={fieldClass}
                placeholder="you@email.com"
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="service">
              How can I help?
            </label>
            <select
              id="service"
              value={form.service}
              onChange={update("service")}
              className={`${fieldClass} appearance-none`}
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              rows={3}
              value={form.message}
              onChange={update("message")}
              className={`${fieldClass} resize-none`}
              placeholder="Neighborhoods you like, timeline, budget range…"
            />
          </div>

          {status === "error" ? (
            <p className="text-[13px] text-clay">
              Something went wrong sending that. Please try again, or call 407-555-0148.
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "sending"}
            className="group inline-flex h-12 w-full items-center justify-center gap-3 border border-clay bg-clay px-6 font-body text-[12px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-claydeep disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send Inquiry"}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </button>
          <p className="text-[11px] leading-relaxed text-ink/45">
            Your information stays with Jackie Chang and is never sold or shared.
          </p>
        </form>
      )}
    </Reveal>
  );
}