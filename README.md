📜 Smart Bookmark

Smart Bookmark is a modern, premium bookmark manager built with Next.js, Supabase, and Tailwind CSS. It lets users sign in with Google, save personal bookmarks, and manage them with a clean, animated UI.

---
Features

* Google OAuth authentication
* Add, view, and delete bookmarks
* Premium vintage-style UI
* Smooth animations and transitions
* Toast notifications for actions
* Secure cloud storage with Supabase

---

 Tech Stack

* Frontend: Next.js (App Router)
* Styling: Tailwind CSS
* Backend & Auth: Supabase
* Notifications: react-hot-toast

---

 Getting Started

Follow these steps to run the project locally.

1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd smart-bookmark
```

 2️⃣ Install dependencies

```bash
npm install
```

3️⃣ Set up Supabase

1. Go to Supabase Dashboard
2. Create a new project
3. Enable Google provider under Authentication → Providers
4. Copy the following from Settings → API*:

   * Project URL
   * anon public key

 4️⃣ Create `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

▶️ Run the app

```bash
npm run dev
```

Open your browser:
 [http://localhost:3000](http://localhost:3000)

---

 How to Use

1. Click Sign in with Google
2. Allow authentication
3. Add a bookmark with Title and URL
4. View your saved bookmarks
5. Delete any bookmark instantly

---

 📂 Project Structure

```
smart-bookmark/
├─ app/
│  ├─ page.js
│  ├─ globals.css
│  └─ layout.js
├─ lib/
│  └─ supabaseClient.js
├─ .env.local
├─ package.json
└─ README.md
```
---

 Challenges Faced & Solutions

This project involved multiple real-world development challenges. Below are the key issues faced and how they were resolved.
1️. Supabase Authentication Errors

Problem:

Google login failed with `Unsupported provider` and `Invalid Origin` errors.

Solution:

* Enabled Google provider explicitly in Supabase Authentication settings.
* Correctly configured OAuth credentials in Google Cloud Console.
* Ensured the callback URL matched Supabase exactly (no trailing slash).

---

2️.Environment Variable Issues

Problem:

Application crashed with `supabaseUrl is required` error.

Solution:

* Added `.env.local` file with correct variable names.
* Restarted the development server after changes.

---

3️.Module Resolution Errors in Next.js

Problem:

Errors like `Module not found: Can't resolve '@/lib/supabaseClient'`.

Solution:

* Fixed incorrect import paths.
* Ensured file structure matched imports.
* Removed duplicate exports that caused naming conflicts.

---

4️.Tailwind & CSS Configuration Issues

Problem:

* Tailwind styles not applying correctly.
* Errors related to PostCSS and Tailwind plugins.

Solution:

* Installed correct Tailwind dependencies.
* Updated PostCSS configuration.
* Restarted development server after setup.

---

5. UI/UX Layout Problems

Problem:

UI felt cramped and not visually appealing.

Solution:

* Switched to a full-page layout.
* Increased spacing and typography scale.
* Added animations, gradients, and toast notifications.
