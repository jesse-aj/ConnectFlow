"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { normalizePhone } from "@/lib/domain/phone";
import { validateTemplate } from "@/lib/domain/message";

function readContactForm(formData: FormData) {
  const fullName = String(formData.get("full_name") ?? "").trim().replace(/\s+/g, " ");
  const phoneInput = String(formData.get("phone") ?? "");
  if (!fullName) return { error: "Please enter the person's name." };
  const phone = normalizePhone(phoneInput);
  if (!phone) return { error: "That phone number does not look right. Check it and try again." };
  return { fullName, phone };
}

function duplicateOrFail(code: string | undefined): string {
  return code === "23505"
    ? "This phone number is already saved."
    : "Something went wrong. Please try again.";
}

export async function addContact(formData: FormData) {
  const parsed = readContactForm(formData);
  if ("error" in parsed) redirect(`/contacts/new?error=${encodeURIComponent(parsed.error!)}`);

  if (formData.get("consent") !== "on") {
    redirect(`/contacts/new?error=${encodeURIComponent("Please confirm the person agreed to receive follow-up messages.")}`);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("create_contact_with_follow_up", {
    p_full_name: parsed.fullName,
    p_phone: parsed.phone,
    p_consent: true,
  });
  if (error) redirect(`/contacts/new?error=${encodeURIComponent(duplicateOrFail(error.code))}`);

  revalidatePath("/");
  revalidatePath("/contacts");
  redirect(`/contacts/${data}?saved=1`);
}

export async function deleteContact(formData: FormData) {
  const id = String(formData.get("id"));
  const supabase = await createClient();

  // Ask for the deleted row back: if the delete policy is missing, Supabase
  // returns no error but removes nothing, so an empty result means failure.
  const { data, error } = await supabase.from("contacts").delete().eq("id", id).select("id");
  if (error || !data?.length) {
    redirect(`/contacts/${id}?error=${encodeURIComponent("Could not delete this contact. Please try again.")}`);
  }

  revalidatePath("/");
  revalidatePath("/contacts");
  redirect("/contacts?deleted=1");
}

export async function updateContact(formData: FormData) {
  const id = String(formData.get("id"));
  const parsed = readContactForm(formData);
  if ("error" in parsed) redirect(`/contacts/${id}?error=${encodeURIComponent(parsed.error!)}`);

  const supabase = await createClient();
  const { error } = await supabase
    .from("contacts")
    .update({ full_name: parsed.fullName, phone: parsed.phone, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) redirect(`/contacts/${id}?error=${encodeURIComponent(duplicateOrFail(error.code))}`);

  revalidatePath("/");
  revalidatePath("/contacts");
  revalidatePath(`/contacts/${id}`);
  redirect(`/contacts/${id}?updated=1`);
}

/** Called when the leader taps "Open WhatsApp". Records that the chat was opened, not that it was sent. */
export async function markOpened(followUpId: string) {
  const supabase = await createClient();
  await supabase
    .from("follow_ups")
    .update({ message_opened_at: new Date().toISOString() })
    .eq("id", followUpId)
    .eq("status", "open")
    .is("message_opened_at", null);
  revalidatePath("/");
}

/** Called when the leader confirms she sent the message. Closes the follow-up. */
export async function confirmSent(formData: FormData) {
  const followUpId = String(formData.get("follow_up_id"));
  const contactId = String(formData.get("contact_id") ?? "");
  const supabase = await createClient();
  await supabase
    .from("follow_ups")
    .update({ status: "completed", sent_confirmed_at: new Date().toISOString() })
    .eq("id", followUpId)
    .eq("status", "open");
  revalidatePath("/");
  if (contactId) revalidatePath(`/contacts/${contactId}`);
}

export async function saveTemplate(formData: FormData) {
  const template = String(formData.get("template") ?? "").trim();
  const error = validateTemplate(template);
  if (error) redirect(`/template?error=${encodeURIComponent(error)}`);

  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/login");

  const { error: dbError } = await supabase
    .from("settings")
    .upsert({ owner_id: auth.user.id, follow_up_template: template, updated_at: new Date().toISOString() });
  if (dbError) redirect(`/template?error=${encodeURIComponent("Could not save. Please try again.")}`);

  revalidatePath("/");
  redirect("/template?saved=1");
}
