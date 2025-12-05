export interface ImageDetail {
  src: string;
  className?: string;
  delay: number;
}

export interface ImagesProps {
  images: ImageDetail[];
}
