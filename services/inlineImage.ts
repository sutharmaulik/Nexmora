// Keeps a photo inside its database record, so no Storage bucket or Drive script is needed.
// A Firestore record holds 1 MB at most and a project has three photos, hence the small limit.
const MAX_CHARS = 300_000;

function readAsDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the image file"));
    reader.readAsDataURL(blob);
  });
}

export async function toInlineImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file");

  const original = await readAsDataUrl(file);
  if (original.length <= MAX_CHARS) return original;

  if (file.type === "image/gif" || file.type === "image/svg+xml") {
    throw new Error("This GIF or SVG is too large. Please use one under 200 KB");
  }

  // Redraw smaller and smaller until it fits.
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const canvas = document.createElement("canvas");
  try {
    for (let side = 1600; side >= 400; side = Math.round(side * 0.8)) {
      const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

      let result = canvas.toDataURL("image/webp", 0.7);
      // Browsers that can't write WebP return PNG; JPEG is far smaller for photos.
      if (!result.startsWith("data:image/webp") && file.type === "image/jpeg") {
        result = canvas.toDataURL("image/jpeg", 0.7);
      }
      if (result.length <= MAX_CHARS) return result;
    }
  } finally {
    bitmap.close();
  }
  throw new Error("This image is too detailed to save. Please choose a smaller one");
}
