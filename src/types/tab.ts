import { ComponentType } from 'react';

export interface IconProps {
  isActive: boolean;
}

export interface TabProps {
  tabs: { name: string; icon: ComponentType<IconProps> }[];
  activeIndex: number;
  onChange: (index: number) => void;
}
