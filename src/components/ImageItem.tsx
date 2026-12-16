import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "../lib/utils";
import type { ImageItemProps } from "../types/interfaces";

export function ImageItem({ image, isFeatured = false, onDelete, isSelected, onToggleSelection }: ImageItemProps) {
  const { setNodeRef, setActivatorNodeRef, attributes, listeners, transform, transition, isDragging } = useSortable({
    id: image.id,
  });
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        "relative aspect-square origin-top-left rounded-lg",
        isFeatured && "col-span-2 row-span-2",
        isDragging && "z-10 opacity-70",
        isSelected && "ring-2 ring-blue-500",
      )}
    >
      <img src={image.src} alt={image.alt} className="size-full rounded-lg object-cover" />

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
      <Button
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        size="icon"
        aria-label={`Drag ${image.alt}`}
        className="absolute right-2 bottom-2 cursor-grab touch-none bg-white/90 text-black hover:bg-white"
      >
        <GripVertical />
      </Button>
    </li>
  );
}
