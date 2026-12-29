import assets from "./r2-assets.json";

export const CLOUDINARY_CLOUD =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "njljiov2";

const publicBase = process.env.NEXT_PUBLIC_R2_BASE_URL?.trim().replace(/\/+$/, "");
const renditions: Readonly<Record<string, string>> = assets;

export function cld(id: string, transform = "f_auto,q_auto"): string {
  // Crops, grayscale treatments and downloads each have their own stored file.
  const fixedUrl = id.startsWith("https://res.cloudinary.com/");
  const key = renditions[fixedUrl ? id : `${transform}/${id}`];
  if (publicBase && key) return `${publicBase}/${key}`;
  if (fixedUrl) return id;

  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/image/upload/${transform}/${id}`;
}
