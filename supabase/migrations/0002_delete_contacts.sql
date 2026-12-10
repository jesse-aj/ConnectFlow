-- Allow the leader to delete her own contacts.
-- Their follow-ups are removed automatically (on delete cascade).
create policy "contacts owner delete"
  on public.contacts
  for delete
  using (owner_id = auth.uid());
