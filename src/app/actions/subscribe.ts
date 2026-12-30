"use server";

import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

export type SubscribeState = {
  status: "idle" | "ok" | "error" | "closed";
  message?: string;
};

/*
  Newsletter sign-up. Stores one row in the Supabase table `subscribers`
  (see supabase/migrations). Until the Supabase keys are set, the form says so
  instead of pretending to work.
*/
export async function subscribe(_prev: SubscribeState, form: FormData): Promise<SubscribeState> {
  // Bots fill every field; people never see this one.
  if (form.get("company")) return { status: "ok", message: "Signed up. See you at the table." };

  const email = z.email().safeParse(String(form.get("email") ?? "").trim().toLowerCase());
  if (!email.success) {
    return { status: "error", message: "That doesn't look like an email address. Check it and try again." };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    return { status: "closed", message: "Sign-up opens when the site launches." };
  }

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("subscribers").insert({ email: email.data, source: "site" });

  // 23505: already on the list. That is a success from the reader's side.
  if (error && error.code !== "23505") {
    return { status: "error", message: "That didn't save. Try again in a minute." };
  }
  return { status: "ok", message: "Signed up. See you at the table." };
}
