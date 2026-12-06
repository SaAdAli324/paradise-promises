import Image, { type StaticImageData } from "next/image";
import {
  PlaceholderFrame,
  type PlaceholderAspect,
} from "@/components/ui/placeholder-frame";

type MediaAspect = Exclude<PlaceholderAspect, "logo">;

interface EditorialMediaFrameProps {
  image?: StaticImageData;
  alt?: string;
  placeholderLabel: string;
  aspect: MediaAspect;
  sizes: string;
  priority?: boolean;
  objectPosition?: "center" | "top";
  tone?: "light" | "dark";
  className?: string;
}

const aspectClasses: Record<MediaAspect, string> = {
  "4/3": "aspect-[4/3]",
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-video",
  square: "aspect-square",
};

export function EditorialMediaFrame({
  image,
  alt,
  placeholderLabel,
  aspect,
  sizes,
  priority = false,
  objectPosition = "center",
  tone = "light",
  className = "",
}: EditorialMediaFrameProps) {
  if (!image) {
    return (
      <PlaceholderFrame
        label={placeholderLabel}
        aspect={aspect}
        tone={tone}
        className={className}
      />
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[var(--radius-md)] border ${
        tone === "dark"
          ? "border-border-gold-ring bg-primary-deep"
          : "border-border-subtle bg-subtle"
      } ${aspectClasses[aspect]} ${className}`}
    >
      <Image
        src={image}
        alt={alt ?? placeholderLabel}
        fill
        sizes={sizes}
        placeholder="blur"
        priority={priority}
        className={`object-cover ${objectPosition === "top" ? "object-top" : "object-center"}`}
      />
    </div>
  );
}
