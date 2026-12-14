import { Trash2 } from "lucide-react";
import { cn } from "../lib/utils";
import type { Image } from "../types/image";
import { Button } from "./ui/button";

interface ImageItemProps {
  image: Image;
  isFeatured?: boolean;
  onDelete: (id: string) => void;
}

export function ImageItem({ image, isFeatured = false, onDelete }: ImageItemProps) {
  return (
    <li className={cn("relative overflow-hidden rounded-lg", isFeatured && "lg:col-span-2 lg:row-span-2")}>
      <img src={image.src} alt={image.alt} className="size-full object-cover" />
      <Button
        size="icon"
        aria-label={`Delete ${image.alt}`}
        className="absolute top-2 right-2 bg-red-600 text-white hover:bg-red-700"
        onClick={() => onDelete(image.id)}
      >
        <Trash2 />
      </Button>
    </li>
  );
}
