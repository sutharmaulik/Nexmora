import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "@/firebase/config";
import { compressImage } from "@/utils/compressImage";
import { DRIVE_UPLOAD_URL, uploadToDrive } from "@/services/driveUpload";
import { toInlineImage } from "@/services/inlineImage";

// Set NEXT_PUBLIC_IMAGE_STORE=storage once Firebase Storage is turned on.
const USE_FIREBASE_STORAGE = process.env.NEXT_PUBLIC_IMAGE_STORE === "storage";

function requireStorage() {
  if (!storage) throw new Error("Firebase Storage is not configured");
  return storage;
}

export async function uploadImage(
  file: File,
  path: string
): Promise<string> {
  const upload = await compressImage(file);
  if (DRIVE_UPLOAD_URL) return uploadToDrive(upload);
  if (!USE_FIREBASE_STORAGE) return toInlineImage(upload);
  const storageRef = ref(requireStorage(), `${path}/${Date.now()}_${upload.name}`);
  const snapshot = await uploadBytes(storageRef, upload);
  return getDownloadURL(snapshot.ref);
}

export async function uploadMultipleImages(
  files: File[],
  path: string
): Promise<string[]> {
  return Promise.all(files.map((file) => uploadImage(file, path)));
}

export async function deleteImageByUrl(url: string) {
  try {
    const path = decodeURIComponent(url.split("/o/")[1]?.split("?")[0] || "");
    if (path) await deleteObject(ref(requireStorage(), path));
  } catch {
    // Storage path extraction may fail for external URLs
  }
}
