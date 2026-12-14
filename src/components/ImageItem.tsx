import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";
import type { Image } from "../types/image";

interface ImageItemProps {
  image: Image;
  isFeatured?: boolean;
  onDelete: (id: string) => void;
}

export function ImageItem({ image, isFeatured = false, onDelete }: ImageItemProps) {
  const { setNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: image.id,
  });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "relative origin-top-left",
        isFeatured && "lg:col-span-2 lg:row-span-2",
        isDragging && "z-10 opacity-70",
      )}
    >
      <div {...attributes} {...listeners} className="size-full cursor-grab">
        <img src={image.src} alt={image.alt} className="size-full rounded-lg object-cover" />
      </div>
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
