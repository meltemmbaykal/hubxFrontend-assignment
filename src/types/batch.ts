export interface FallingImage {
  src: string;
  top: number;
  width: number;
  delay: number;
}

export interface BatchAnimationProps {
  mainSrc: string;
  mainAlt: string;
  fallingImages: FallingImage[];
}
