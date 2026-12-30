import Image, { type StaticImageData } from "next/image";
import { ImageReveal } from "@/components/motion/Reveal";

interface PhotoProps {
  src: StaticImageData;
  alt: string;
  sizes: string;
  /** Sets the crop: an aspect ratio or a height, plus placement. */
  className: string;
  /** object-position utility, when the subject is off centre. */
  position?: string;
  /** For photographs visible on arrival: loads first, and does not animate. */
  priority?: boolean;
}

/** A cropped photograph that settles into place once as it scrolls into view. */
export function Photo({ src, alt, sizes, className, position = "object-center", priority = false }: PhotoProps) {
  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      quality={70}
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      className={`object-cover ${position}`}
    />
  );
  return (
    <div className={`relative overflow-hidden bg-line ${className}`}>
      {priority ? image : <ImageReveal className="absolute inset-0">{image}</ImageReveal>}
    </div>
  );
}
