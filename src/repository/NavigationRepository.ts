import React from 'react';

export interface BottomTabs {
  title: string,
  isSelected?: boolean,
  component: React.ComponentType<any>
}

export interface NavigationRepository {
  getTabs(): Promise<BottomTabs[]>
}