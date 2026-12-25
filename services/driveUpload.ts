import { auth } from "@/firebase/config";

/** Web app address of google-drive/Code.gs. Empty means uploads go to Firebase Storage. */
export const DRIVE_UPLOAD_URL = process.env.NEXT_PUBLIC_DRIVE_UPLOAD_URL || "";

function toBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(new Error("Could not read the image file"));
    reader.readAsDataURL(file);
  });
}

export async function uploadToDrive(file: File): Promise<string> {
  const user = auth?.currentUser;
  if (!user) throw new Error("Please sign in again before uploading");

  // Sent as plain text on purpose: Apps Script can't answer a CORS preflight request.
  const response = await fetch(DRIVE_UPLOAD_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      token: await user.getIdToken(),
      name: file.name,
      type: file.type,
      data: await toBase64(file),
    }),
  });

  const result = await response.json().catch(() => null);
  if (!result?.url) {
    throw new Error(result?.error || "Google Drive did not accept the upload. Check the script deployment");
  }
  return result.url;
}
