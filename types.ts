// FIX: Import React to resolve 'React.ComponentType' type.
import React from 'react';

export interface Tool {
  id: string;
  name: string;
  icon: string;
  component: React.ComponentType;
}

export interface ToolCategory {
  id: string;
  title: string;
  icon: string;
  tools: Tool[];
}

export interface ToolData {
  [key: string]: {
    title: string;
    icon: string;
    tools: {
      id: string;
      name: string;
      icon: string;
      isPlaceholder?: boolean;
    }[];
  };
}