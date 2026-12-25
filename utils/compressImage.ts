const QUALITY = 0.7;
const MAX_SIDE = 2000;

// GIF (animation) and SVG (vector) would be damaged by redrawing, so they are left alone.
const COMPRESSIBLE = ["image/jpeg", "image/png", "image/webp"];

function encode(canvas: HTMLCanvasElement, type: string) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, QUALITY));
}

/**
 * Shrinks an image in the browser before upload: 70% quality, longest side at most 2000px.
 * Returns the original file if it can't be processed or wouldn't get smaller.
 */
export async function compressImage(file: File): Promise<File> {
  if (!COMPRESSIBLE.includes(file.type)) return file;

  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    // WebP keeps transparency. Browsers that can't write it hand back a PNG instead.
    let blob = await encode(canvas, "image/webp");
    if (blob?.type !== "image/webp") {
      // JPEG has no transparency, so only use it for photos that were already JPEG.
      blob = await encode(canvas, file.type === "image/jpeg" ? "image/jpeg" : "image/png");
    }
    if (!blob || blob.size >= file.size) return file;

    const extension = blob.type.split("/")[1].replace("jpeg", "jpg");
    const name = `${file.name.replace(/\.[^.]+$/, "")}.${extension}`;
    return new File([blob], name, { type: blob.type });
  } catch {
    return file;
  }
}
