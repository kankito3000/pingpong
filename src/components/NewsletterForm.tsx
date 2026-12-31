"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/app/actions/subscribe";

const initial: SubscribeState = { status: "idle" };

export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initial);

  if (state.status === "ok") {
    return (
      <p role="status" className="text-heading">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="max-w-[34rem]" noValidate>
      <label htmlFor="email" className="block text-small text-steel">
        Email address
      </label>
      <div className="mt-1 flex items-stretch gap-6">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-describedby="email-note"
          className="min-w-0 flex-1 rounded-none border-b border-ink bg-transparent py-3 text-body placeholder:text-steel focus:outline-none focus-visible:shadow-[0_1px_0_0_var(--color-ink)]"
          placeholder="you@example.com"
        />
        {/* Honeypot: hidden from people, irresistible to bots. */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
        <button
          type="submit"
          disabled={pending}
          className="link min-h-11 cursor-pointer font-medium disabled:text-steel"
        >
          {pending ? "Signing up" : "Sign up"}
        </button>
      </div>
      <p id="email-note" role={state.status === "error" ? "alert" : undefined} className="mt-3 min-h-6 text-small text-steel">
        {state.message ?? "One email when a new city or guide goes up. Nothing else."}
      </p>
    </form>
  );
}
