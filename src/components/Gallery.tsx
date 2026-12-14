import { useState } from "react";
import type { Image } from "../types/image";
import { ImageItem } from "./ImageItem";
import type { DragEndEvent } from "@dnd-kit/core/dist/types/events";
import { useDragSensors } from "../hooks/useDragSensors";
import { closestCenter, DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { arrayMove } from "@dnd-kit/sortable";

const IMAGES: Image[] = [
  { id: "237", src: "https://picsum.photos/id/237/600/400", alt: "Black puppy sitting on a wooden floor" },
  { id: "10", src: "https://picsum.photos/id/10/600/400", alt: "Pine forest in front of a blue lake" },
  { id: "1015", src: "https://picsum.photos/id/1015/600/400", alt: "Blue river between rocky mountains" },
  { id: "1025", src: "https://picsum.photos/id/1025/600/400", alt: "Pug wrapped in a checked blanket" },
  { id: "1039", src: "https://picsum.photos/id/1039/600/400", alt: "Waterfall in a green valley" },
  { id: "1069", src: "https://picsum.photos/id/1069/600/400", alt: "Orange jellyfish in blue water" },
  { id: "1074", src: "https://picsum.photos/id/1074/600/400", alt: "Lioness looking at the camera" },
  { id: "1080", src: "https://picsum.photos/id/1080/600/400", alt: "Boxes full of red strawberries" },
];

export function Gallery() {
  const [images, setImages] = useState<Image[]>(IMAGES);
  const sensors = useDragSensors();

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this image?")) {
      setImages(images.filter((image) => image.id !== id));
    }
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over) return;

    const oldIndex = images.findIndex((image) => image.id === active.id);
    const newIndex = images.findIndex((image) => image.id === over.id);
    setImages(arrayMove(images, oldIndex, newIndex));
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={images}>
        <ul role="list" className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {images.map((image, index) => (
            <ImageItem key={image.id} image={image} isFeatured={index === 0} onDelete={handleDelete} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
