import React from 'react';

export interface Competitor {
  name: string;
  description: string;
  analysis: string;
}

export interface GameFeature {
  // Fix: Changed type from JSX.Element to React.ReactNode to resolve the 'Cannot find namespace JSX' error.
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface DifficultyLevel {
  level: string;
  title: string;
  description: string;
  mechanics: {
    ai: string;
    resources: string;
    missions: string;
  };
  icon: React.ReactNode;
}

export interface Narrative {
  synopsis: {
    title: string;
    content: string;
  };
  protagonist: {
    title: string;
    content: string;
  };
  conflict: {
    title: string;
    content: string;
  };
}

export interface AudioFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface CustomizationFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface CombatFeature {
  icon: React.ReactNode;
  title: string;
  description: string;
}
