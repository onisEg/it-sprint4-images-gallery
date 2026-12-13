import type { Image } from "../types/image";

interface ImageItemProps {
  image: Image;
  isFeatured?: boolean;
}

export function ImageItem({ image, isFeatured = false }: ImageItemProps) {
  const className = isFeatured ? "image-item image-item--featured" : "image-item";

  return (
    <li className={className}>
      <img src={image.src} alt={image.alt} />
    </li>
  );
}
