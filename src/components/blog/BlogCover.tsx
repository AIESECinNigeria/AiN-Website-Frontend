import BlogImage from "@/components/blog/BlogImage";
import type { BlogImageData, BlogPost } from "@/lib/blog/types";

const coverWidth = 1600;
const coverHeight = 900;
const coverRatio = coverWidth / coverHeight;

export default function BlogCover({
  image,
  alt,
  sizes,
  loading,
}: {
  image: BlogPost["coverImage"];
  alt: string;
  sizes?: string;
  loading?: "eager" | "lazy";
}) {
  if (!image?.url) return null;

  const imageUrl = getCoverUrl(image);
  const displayImage = imageUrl === image.url ? image : { ...image, url: imageUrl };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-aiesec-neutral-100">
      <BlogImage
        image={displayImage}
        alt={alt}
        sizes={sizes}
        loading={loading}
        className="absolute inset-0 h-full w-full object-cover"
      />
    </div>
  );
}

function getCoverUrl(image: BlogImageData): string {
  const { url, width, height, crop, hotspot } = image;
  if (!width || !height || !url) return url;
  if (Math.abs(width / height - coverRatio) < 0.001) return url;

  let source: URL;
  try {
    source = new URL(url);
  } catch {
    return url;
  }
  if (source.hostname !== "cdn.sanity.io") return url;

  const cropLeft = Math.round((crop?.left ?? 0) * width);
  const cropTop = Math.round((crop?.top ?? 0) * height);
  const cropRect = {
    left: cropLeft,
    top: cropTop,
    width: Math.round(width - (crop?.right ?? 0) * width - cropLeft),
    height: Math.round(height - (crop?.bottom ?? 0) * height - cropTop),
  };
  if (cropRect.width <= 0 || cropRect.height <= 0) return url;
  const hasEditorCrop = Boolean(crop?.left || crop?.top || crop?.right || crop?.bottom);
  const focalX = hotspot?.x == null ? cropRect.left + cropRect.width / 2 : hotspot.x * width;
  const focalY = hotspot?.y == null ? cropRect.top + cropRect.height / 2 : hotspot.y * height;
  let rect: { left: number; top: number; width: number; height: number };

  if (cropRect.width / cropRect.height > coverRatio) {
    rect = {
      width: Math.round(cropRect.height * coverRatio),
      height: cropRect.height,
      left: 0,
      top: cropRect.top,
    };
    rect.left = Math.max(
      cropRect.left,
      Math.min(Math.round(focalX - rect.width / 2), cropRect.left + cropRect.width - rect.width),
    );
  } else {
    rect = {
      width: cropRect.width,
      height: Math.round(cropRect.width / coverRatio),
      left: cropRect.left,
      top: 0,
    };
    rect.top = Math.max(
      cropRect.top,
      Math.min(Math.round(focalY - rect.height / 2), cropRect.top + cropRect.height - rect.height),
    );
  }

  source.searchParams.set("w", String(coverWidth));
  source.searchParams.set("h", String(coverHeight));
  source.searchParams.set("fit", "crop");
  source.searchParams.set("auto", "format");

  if (hasEditorCrop || hotspot) {
    source.searchParams.set("rect", `${rect.left},${rect.top},${rect.width},${rect.height}`);
  } else {
    source.searchParams.set("crop", "entropy");
  }

  return source.toString();
}
