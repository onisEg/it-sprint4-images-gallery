import { arrayMove } from '@dnd-kit/sortable';
import type { Image } from '../types/image';

export function reorderImages(images: Image[], activeId: string, overId: string): Image[] {
    const oldIndex = images.findIndex((image) => image.id === activeId);
    const newIndex = images.findIndex((image) => image.id === overId);

    return arrayMove(images, oldIndex, newIndex);
}