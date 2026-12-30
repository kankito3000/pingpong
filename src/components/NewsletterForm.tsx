"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/app/actions/subscribe";

const initial: SubscribeState = { status: "idle" };

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initial);

  if (state.status === "ok") {
    return (
      <p role="status" className="text-subhead">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="max-w-[30rem]" noValidate>
      <label htmlFor="email" className="block text-small text-steel">
        Email address
      </label>
      <div className="mt-1 flex items-stretch gap-3">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-describedby="email-note"
          className="min-w-0 flex-1 border-b-2 border-ink bg-transparent py-2.5 text-subhead placeholder:text-steel focus:outline-none focus-visible:shadow-[0_2px_0_0_var(--color-ink)]"
          placeholder="you@example.com"
        />
        {/* Honeypot: hidden from people, irresistible to bots. */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={pending}
          className="bg-ink px-5 text-body font-medium text-ground transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {pending ? "Signing up" : "Sign up"}
        </button>
      </div>
      <p id="email-note" role={state.status === "error" ? "alert" : undefined} className="mt-2 min-h-5 text-small text-steel">
        {state.message ?? "One email when a new city or guide goes up. Nothing else."}
      </p>
    </form>
  );
}
