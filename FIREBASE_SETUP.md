# Firebase Setup Checklist — Nexmora

Complete these steps in [Firebase Console](https://console.firebase.google.com/project/nexmora-4baa0) for the website and admin panel to work.

## 1. Authentication (Admin login)

1. **Build → Authentication** → click **Get started**
2. **Sign-in method** → **Email/Password** → **Enable** → Save
3. **Users** → **Add user** (your admin email + password)

## 2. Firestore Database (Inquiries + content) — REQUIRED

1. **Build → Firestore Database** → **Create database**
2. Choose a region (e.g. `asia-south1`)
3. Start in **production mode** (we use security rules)
4. Deploy rules from this project:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase use nexmora-4baa0
   firebase deploy --only firestore:rules
   ```
   Or paste `firestore.rules` manually in Console → Firestore → **Rules** → **Publish**

## 3. Storage (Images)

1. **Build → Storage** → **Get started**
2. Deploy `storage.rules` or paste in Console → Storage → **Rules**

## 4. Test inquiry form

1. Open http://localhost:3000/contact
2. Submit the form — you should see “Thank You!”
3. Log in at `/admin/login` → **Inquiries** — the message should appear

## Common errors

| Error | Fix |
|-------|-----|
| `auth/configuration-not-found` | Enable Email/Password in Authentication |
| Form stuck on “Sending…” | Create Firestore database + deploy rules |
| Admin inquiries empty | Log in as admin; inquiries only visible when authenticated |
| `permission-denied` | Deploy `firestore.rules` from this repo |
