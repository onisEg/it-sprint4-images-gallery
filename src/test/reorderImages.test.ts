import { describe, expect, it } from 'vitest';
import type { Image } from '../types/image';
import { reorderImages } from '../utils/reorderImages';

const images: Image[] = [
    { id: '1', src: 'one.jpg', alt: 'One' },
    { id: '2', src: 'two.jpg', alt: 'Two' },
    { id: '3', src: 'three.jpg', alt: 'Three' },
];

describe('reorderImages', () => {
    it('moves the last image to the first position', () => {
        const result = reorderImages(images, '3', '1');

        expect(result.map((image) => image.id)).toEqual(['3', '1', '2']);
    });

    it('does not change the original array', () => {
        reorderImages(images, '3', '1');

        expect(images.map((image) => image.id)).toEqual(['1', '2', '3']);
    });
});