# Save admin photos to Google Drive

Sign in to the Google account whose Drive should hold the photos.

1. Open https://script.google.com and click **New project**.
2. Replace everything in `Code.gs` with the contents of [google-drive/Code.gs](google-drive/Code.gs).
3. Set `ADMIN_EMAILS` to the email you use to sign in to the admin panel. Click **Save**.
4. Click **Deploy → New deployment**, choose the type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then allow the access Google asks for (your own script, using your Drive).
6. Copy the **Web app URL** (it ends in `/exec`).
7. Add this line to `.env.local`:

       NEXT_PUBLIC_DRIVE_UPLOAD_URL=paste_the_url_here

8. Run `npm run build` and upload the new `out` folder to your hosting.

Photos are saved in a Drive folder named **Nexmora Website Uploads**, and each one is
visible to anyone who has its link.

If you change the script later, use **Deploy → Manage deployments → Edit → New version**
so the address stays the same.

Admin sign-in (Firebase Authentication) and the database (Firestore) must still be set up.
