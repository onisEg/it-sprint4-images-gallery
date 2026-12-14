import { useState } from "react";
import type { Image } from "../types/image";
import { ImageItem } from "./ImageItem";
import type { DragEndEvent } from "@dnd-kit/core/dist/types/events";
import { useDragSensors } from "../hooks/useDragSensors";
import { closestCenter, DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { arrayMove } from "@dnd-kit/sortable";
import { SelectionBar } from "./SelectionBar";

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
  const [selectedImages, setSelectedImages] = useState<Set<string>>(new Set());
  const sensors = useDragSensors();

  const handleToggleSelection = (id: string) => {
    const newSelectedImages = new Set(selectedImages);
    if (newSelectedImages.has(id)) {
      newSelectedImages.delete(id);
    } else {
      newSelectedImages.add(id);
    }
    setSelectedImages(newSelectedImages);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Delete this image?")) return;
    setImages(images.filter((image) => image.id !== id));
    if (selectedImages.has(id)) {
      handleToggleSelection(id);
    }
  };

  const handleDeleteSelected = () => {
    if (!window.confirm("Delete selected images?")) return;
    setImages(images.filter((image) => !selectedImages.has(image.id)));
    setSelectedImages(new Set());
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over) return;

    const oldIndex = images.findIndex((image) => image.id === active.id);
    const newIndex = images.findIndex((image) => image.id === over.id);
    setImages(arrayMove(images, oldIndex, newIndex));
  };

  return (
    <>
      {selectedImages.size > 0 && <SelectionBar count={selectedImages.size} onDelete={handleDeleteSelected} />}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={images}>
          <ul role="list" className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
            {images.map((image, index) => (
              <ImageItem
                key={image.id}
                image={image}
                isFeatured={index === 0}
                isSelected={selectedImages.has(image.id)}
                onDelete={handleDelete}
                onToggleSelection={handleToggleSelection}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </>
  );
}
