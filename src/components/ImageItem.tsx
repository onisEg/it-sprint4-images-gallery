import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";
import type { ImageItemProps } from "../types/interfaces";

export function ImageItem({ image, isFeatured = false, onDelete, isSelected, onToggleSelection }: ImageItemProps) {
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
        isSelected && "ring-2 ring-blue-500",
      )}
    >
      <div {...attributes} {...listeners} onClick={() => onToggleSelection(image.id)} className="size-full cursor-grab">
        <img src={image.src} alt={image.alt} className="size-full rounded-lg object-cover" />
      </div>
      <input
        type="checkbox"
        checked={isSelected}
        onChange={() => onToggleSelection(image.id)}
        aria-label={`Select ${image.alt}`}
        className="absolute top-2 left-2 size-6 accent-blue-600"
      />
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
