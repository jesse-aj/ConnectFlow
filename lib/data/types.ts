export type ContactRow = {
  id: string;
  full_name: string;
  phone: string;
  date_added: string;
  consent_date: string;
};

export type FollowUpRow = {
  id: string;
  due_date: string;
  status: "open" | "completed";
  message_opened_at: string | null;
  sent_confirmed_at: string | null;
  contacts: ContactRow;
};
