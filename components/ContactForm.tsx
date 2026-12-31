"use client";

import { useEffect, useState } from "react";
import { site, solutions } from "@/lib/site";

type Fields = {
  name: string;
  company: string;
  designation: string;
  email: string;
  phone: string;
  interest: string;
  location: string;
  requirement: string;
};

const empty: Fields = {
  name: "",
  company: "",
  designation: "",
  email: "",
  phone: "",
  interest: "",
  location: "",
  requirement: "",
};

const options = [...solutions.map((s) => s.title), "Site assessment", "Not sure yet"];

function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (!f.name.trim()) e.name = "Please enter your name.";
  if (!f.company.trim()) e.company = "Please enter your company.";
  if (!f.email.trim() && !f.phone.trim()) {
    e.email = "Enter an email or a phone number.";
  }
  if (f.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) {
    e.email = "This email does not look right.";
  }
  if (f.phone.trim() && f.phone.replace(/\D/g, "").length < 10) {
    e.phone = "Enter a phone number with at least 10 digits.";
  }
  if (!f.requirement.trim()) e.requirement = "Tell us briefly what you need.";
  return e;
}

function message(f: Fields) {
  return [
    "Enquiry from the ODIRA LABS website",
    "",
    `Name: ${f.name}`,
    `Company: ${f.company}`,
    `Designation: ${f.designation || "-"}`,
    `Email: ${f.email || "-"}`,
    `Phone: ${f.phone || "-"}`,
    `Interested in: ${f.interest || "-"}`,
    `Site location: ${f.location || "-"}`,
    "",
    "Requirement:",
    f.requirement,
  ].join("\n");
}

export default function ContactForm() {
  const [trap, setTrap] = useState("");
  const [delivered, setDelivered] = useState(false);
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState<"" | "email" | "whatsapp">("");

  // Buttons like "Book an ERP Demo" pre-select the solution here
  useEffect(() => {
    const detail = new URLSearchParams(window.location.search).get("interest");
    if (detail && options.includes(detail)) setF((p) => ({ ...p, interest: detail }));
  }, []);

  const set =
    (k: keyof Fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setF((p) => ({ ...p, [k]: e.target.value }));
      setSent("");
    };

  const send = async (via: "email" | "whatsapp") => {
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const text = message(f);
    setDelivered(false);
    if (via === "email") {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, website: trap }),
      }).catch(() => null);
      if (res?.ok) {
        setDelivered(true);
        setSent("");
        return;
      }
      const subject = `Website enquiry: ${f.interest || "Demo request"} (${f.company})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(
        `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
    setSent(via);
  };

  const err = (k: keyof Fields) =>
    errors[k] ? (
      <span className="field-err" id={`e-${k}`}>
        {errors[k]}
      </span>
    ) : null;

  return (
    <form
      id="contact-form"
      className="form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        send("email");
      }}
    >
      <div className="form-grid">
        <label className="field">
          <span>Name *</span>
          <input id="f-name" value={f.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
          {err("name")}
        </label>
        <label className="field">
          <span>Company *</span>
          <input id="f-company" value={f.company} onChange={set("company")} autoComplete="organization" aria-invalid={!!errors.company} aria-describedby={errors.company ? "e-company" : undefined} />
          {err("company")}
        </label>
        <label className="field">
          <span>Designation</span>
          <input id="f-designation" value={f.designation} onChange={set("designation")} autoComplete="organization-title" />
        </label>
        <label className="field">
          <span>Site location</span>
          <input id="f-location" value={f.location} onChange={set("location")} placeholder="District, state" />
        </label>
        <label className="field">
          <span>Work email</span>
          <input id="f-email" type="email" value={f.email} onChange={set("email")} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
          {err("email")}
        </label>
        <label className="field">
          <span>Phone</span>
          <input id="f-phone" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "e-phone" : undefined} />
          {err("phone")}
        </label>
        <label className="field field--wide">
          <span>Interested solution</span>
          <select id="f-interest" value={f.interest} onChange={set("interest")}>
            <option value="">Select one</option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
        <label className="field field--wide">
          <span>Brief requirement *</span>
          <textarea id="f-requirement" rows={4} value={f.requirement} onChange={set("requirement")} placeholder="Which machine, stockyard or workflow would you like us to look at?" aria-invalid={!!errors.requirement} aria-describedby={errors.requirement ? "e-requirement" : undefined} />
          {err("requirement")}
        </label>
      </div>

      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />

      <div className="form-actions">
        <button type="submit" className="btn btn--primary">
          Send enquiry
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => send("whatsapp")}>
          Send on WhatsApp
        </button>
      </div>

      <p className="form-status" role="status">
        {delivered
          ? "Your enquiry has been sent. We will reply with the next step."
          : sent === "email"
          ? "Your email app has opened with the enquiry filled in. Press send there to reach us."
          : sent === "whatsapp"
          ? "WhatsApp has opened with the enquiry filled in. Press send there to reach us."
          : "Enter an email or a phone number so we can reply."}
      </p>
    </form>
  );
}
