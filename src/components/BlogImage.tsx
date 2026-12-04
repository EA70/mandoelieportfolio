"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export const DEFAULT_BLOG_IMAGE = "/architectureLogiciel.jpg";

type BlogImageProps = {
  src?: string | null;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export default function BlogImage({
  src,
  alt,
  sizes,
  className,
  priority,
}: BlogImageProps) {
  const imageSrc = src?.trim() || DEFAULT_BLOG_IMAGE;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  useEffect(() => {
    setFailedSrc(null);
  }, [imageSrc]);

  return (
    <Image
      src={failedSrc === imageSrc ? DEFAULT_BLOG_IMAGE : imageSrc}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      onError={() => setFailedSrc(imageSrc)}
    />
  );
}
