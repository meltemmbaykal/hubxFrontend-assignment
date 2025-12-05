import { ReactNode } from 'react';
export interface ImageWithAnimationProps {
  src: string;
  alt: string;
}

export interface SplitLayoutProps {
  left: ReactNode;
  right: ReactNode;
}

export interface TextSectionProps {
  title1: string;
  title2: string;
  description: string;
}
