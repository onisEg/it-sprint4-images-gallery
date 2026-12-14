import type { Image } from "./image";

export interface ImageItemProps {
  image: Image;
  isFeatured?: boolean;
  isSelected?: boolean;
  onDelete: (id: string) => void;
  onToggleSelection: (id: string) => void;
}
