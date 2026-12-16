import BlogImage from "@/components/blog/BlogImage";
import type { BlogPost } from "@/lib/blog/types";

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

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-aiesec-neutral-100">
      <BlogImage
        image={image}
        alt=""
        sizes={sizes}
        loading={loading}
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl"
      />
      <BlogImage
        image={image}
        alt={alt}
        sizes={sizes}
        loading={loading}
        className="relative z-10 h-full w-full object-contain"
      />
    </div>
  );
}
