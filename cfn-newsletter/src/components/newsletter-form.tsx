"use client";

import { FormEvent, useState } from "react";
import { BRANCHES, INTERESTS } from "@/lib/newsletter";

type Status =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "error"; message: string }
  | { kind: "ok" };

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [branch, setBranch] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [journey, setJourney] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function toggleInterest(value: string) {
    setInterests((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    );
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const honeypot = new FormData(form).get("cfn_hp_x9");

    setStatus({ kind: "saving" });
    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          email,
          branch,
          interests,
          journey,
          cfn_hp_x9: typeof honeypot === "string" ? honeypot : "",
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) {
        setStatus({
          kind: "error",
          message: data.error || "Something went wrong. Try again.",
        });
        return;
      }
      setStatus({ kind: "ok" });
    } catch {
      setStatus({
        kind: "error",
        message: "Network error. Check your connection and try again.",
      });
    }
  }

  if (status.kind === "ok") {
    return (
      <div className="success" role="status">
        <h2>You&apos;re in</h2>
        <p>
          Welcome to the inner circle. Watch your inbox — the next drop is for
          you.
        </p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <label className="field">
        <span>What is your primary email address?</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          placeholder="Email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <fieldset className="fieldset">
        <legend className="fieldset-legend">
          Which branch of our network do you identify with the most?
        </legend>
        {BRANCHES.map((option) => (
          <label key={option} className="choice">
            <input
              type="radio"
              name="branch"
              value={option}
              required
              checked={branch === option}
              onChange={() => setBranch(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>

      <fieldset className="fieldset">
        <legend className="fieldset-legend">
          What kind of content are you most interested in receiving?
        </legend>
        {INTERESTS.map((option) => (
          <label key={option} className="choice">
            <input
              type="checkbox"
              name="interests"
              value={option}
              checked={interests.includes(option)}
              onChange={() => toggleInterest(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>

      <label className="field">
        <span>Tell us a bit about your journey or what brought you here.</span>
        <textarea
          name="journey"
          placeholder="Your story"
          value={journey}
          onChange={(event) => setJourney(event.target.value)}
        />
      </label>

      <label className="hp" aria-hidden="true">
        Leave blank
        <input
          type="text"
          name="cfn_hp_x9"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </label>

      <button className="submit" type="submit" disabled={status.kind === "saving"}>
        {status.kind === "saving" ? "Joining…" : "Join the newsletter"}
      </button>

      <p
        className={`status ${status.kind === "error" ? "error" : ""}`}
        role="status"
      >
        {status.kind === "error" ? status.message : ""}
      </p>
    </form>
  );
}
