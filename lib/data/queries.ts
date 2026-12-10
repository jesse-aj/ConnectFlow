import { createClient } from "@/lib/supabase/server";
import { DEFAULT_TEMPLATE } from "@/lib/config";
import type { ContactRow, FollowUpRow } from "./types";

export async function getTemplate(): Promise<string> {
  const supabase = await createClient();
  const { data } = await supabase.from("settings").select("follow_up_template").maybeSingle();
  return data?.follow_up_template ?? DEFAULT_TEMPLATE;
}

/** All open follow-ups with their contact, ordered by due date. */
export async function getOpenFollowUps(): Promise<FollowUpRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("follow_ups")
    .select("id, due_date, status, message_opened_at, sent_confirmed_at, contacts!inner(id, full_name, phone, date_added, consent_date)")
    .eq("status", "open")
    .order("due_date", { ascending: true });
  if (error) throw new Error("Could not load follow-ups.");
  return (data ?? []) as unknown as FollowUpRow[];
}

export async function getFollowUp(id: string): Promise<FollowUpRow | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("follow_ups")
    .select("id, due_date, status, message_opened_at, sent_confirmed_at, contacts!inner(id, full_name, phone, date_added, consent_date)")
    .eq("id", id)
    .maybeSingle();
  return (data as unknown as FollowUpRow) ?? null;
}

export async function getContacts(search: string): Promise<ContactRow[]> {
  const supabase = await createClient();
  let query = supabase
    .from("contacts")
    .select("id, full_name, phone, date_added, consent_date")
    .order("full_name", { ascending: true });

  // Strip characters that have meaning in PostgREST filter syntax.
  const term = search.replace(/[%_,()*]/g, "").trim();
  if (term) query = query.or(`full_name.ilike.%${term}%,phone.ilike.%${term}%`);

  const { data, error } = await query;
  if (error) throw new Error("Could not load contacts.");
  return (data ?? []) as ContactRow[];
}

export async function getContact(id: string): Promise<ContactRow | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("contacts")
    .select("id, full_name, phone, date_added, consent_date")
    .eq("id", id)
    .maybeSingle();
  return (data as ContactRow) ?? null;
}

/** Full follow-up history for one contact, newest first. */
export async function getContactFollowUps(contactId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("follow_ups")
    .select("id, due_date, status, message_opened_at, sent_confirmed_at, created_at")
    .eq("contact_id", contactId)
    .order("due_date", { ascending: false });
  return data ?? [];
}
