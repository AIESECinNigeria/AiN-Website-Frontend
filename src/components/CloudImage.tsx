import { cld, CLOUDINARY_CLOUD } from "@/lib/cloudinary";

/** The public ID and crop settings select the exact stored image variant. */
export default function CloudImage({
  id,
  alt,
  className = "",
  format = "auto",
  crop,
  ar,
  gravity = "auto",
  grayscale = false,
  width = 1000,
  loading = "lazy",
}: {
  id: string;
  alt: string;
  className?: string;
  format?: "auto" | "webp";
  /** Cloudinary crop mode. Omit to deliver the image untouched. */
  crop?: "fill" | "lfill" | "fit" | "pad" | "thumb" | "scale";
  /** Target aspect ratio, e.g. "3:4", "1:1", "3:2". Used with `crop`. */
  ar?: string;
  /** What a `fill`/`thumb` crop should keep. */
  gravity?: "auto" | "face" | "faces" | "center";
  /** Deliver the image in black and white. */
  grayscale?: boolean;
  /** Source width Cloudinary renders at when cropping. */
  width?: number;
  loading?: "eager" | "lazy";
}) {
  const cloud = CLOUDINARY_CLOUD;

  const parts: string[] = [format === "webp" ? "f_webp" : "f_auto", "q_auto"];
  if (crop) {
    parts.push(`c_${crop}`, `w_${width}`);
    if (ar) parts.push(`ar_${ar}`);
    parts.push(`g_${gravity}`);
  }
  if (grayscale) parts.push("e_grayscale");
  const transform = parts.join(",");

  if (!cloud) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-slate-200 to-slate-400 ${className}`}
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={cld(id, transform)}
      alt={alt}
      loading={loading}
      className={className}
    />
  );
}

