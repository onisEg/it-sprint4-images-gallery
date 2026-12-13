import type { Image } from "../types/image";

interface ImageItemProps {
  image: Image;
}

export default function ImageItem({ image }: ImageItemProps) {
  return (
    <li>
      <img src={image.src} alt={image.alt} />
    </li>
  );
}
