# ConnectFlow

A simple app for the Rotoract UENR membership leader to save new contacts and follow up with them on WhatsApp.

- Save a contact (name, phone, consent). A follow-up is set automatically for 2 days later.
- Dashboard shows overdue, due-today and upcoming follow-ups.
- "Open WhatsApp" opens a chat with a prefilled message. "I sent it" confirms it was sent.
- The follow-up message can be edited in the **Message** tab. Use `{name}` for the person's first name.
- Installable to the phone home screen. Requires an internet connection.

Stack: Next.js, Tailwind CSS, Supabase (Auth + PostgreSQL), deployed on Vercel.

## Setup

### 1. Supabase
1. Create a project at supabase.com.
2. Open **SQL Editor**, paste the contents of `supabase/migrations/0001_init.sql`, and run it. Then do the same with `supabase/migrations/0002_delete_contacts.sql`.
3. **Authentication → Sign In / Providers → Email**: keep email enabled.
4. **Authentication → Users → Add user**: create the leader's account with her email address.
5. **Authentication → URL Configuration**:
   - Site URL: your Vercel URL (or `http://localhost:3000` while testing locally).
   - Redirect URLs: add `http://localhost:3000/auth/callback` and `https://YOUR-VERCEL-DOMAIN/auth/callback`.
6. **Project Settings → API**: copy the Project URL and the `anon` public key.

### 2. Local run
```bash
cp .env.example .env.local     # fill in the Supabase URL and anon key
npm install
npm run dev                    # http://localhost:3000
npm test                       # unit tests for phone, dates, and messages
```

### 3. Deploy on Vercel
1. Import this repository in Vercel.
2. Add the two `NEXT_PUBLIC_SUPABASE_*` environment variables.
3. Deploy. Add the Vercel URL to Supabase's redirect URLs (step 1.5).

## Notes
- Sign-in is by email link only. Signup is blocked for anyone who does not already have an account.
- A contact can be deleted from its page (asks for confirmation). Their follow-up history is removed with it.
- Phone numbers are stored as `+233...`. Local numbers like `0244123456` are converted automatically.
- "Opened in WhatsApp" only means the chat was opened. The app cannot know whether the message was sent or read.
- Times use the Africa/Accra timezone (set in `lib/config.ts`).
