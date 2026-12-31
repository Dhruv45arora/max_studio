import Image from "next/image";

type FramedImageProps = {
  src: string;
  alt: string;
  slot?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
};

export function FramedImage({
  src,
  alt,
  slot,
  priority = false,
  sizes = "100vw",
  className = "",
  fill = true,
  width,
  height,
}: FramedImageProps) {
  if (!src) {
    return (
      <div className={`neutral-frame ${className}`} role="img" aria-label={alt || slot || "Image"}>
        <span>{slot || "Image slot"}</span>
      </div>
    );
  }

  if (fill) {
    const fillsParent = className.split(/\s+/).includes("absolute");
    return (
      <div
        className={`frame overflow-hidden ${fillsParent ? "" : "relative"} ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`frame overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width ?? 1600}
        height={height ?? 900}
        priority={priority}
        sizes={sizes}
        className="h-auto w-full object-cover"
      />
    </div>
  );
}
