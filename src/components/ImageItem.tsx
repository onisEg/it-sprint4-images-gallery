import { cn } from "../lib/utils";
import type { Image } from "../types/image";

interface ImageItemProps {
  image: Image;
  isFeatured?: boolean;
}

export function ImageItem({ image, isFeatured = false }: ImageItemProps) {
  return (
    <li className={cn("overflow-hidden rounded-lg", isFeatured && "lg:col-span-2 lg:row-span-2")}>
      <img src={image.src} alt={image.alt} className="size-full object-cover" />
    </li>
  );
}
