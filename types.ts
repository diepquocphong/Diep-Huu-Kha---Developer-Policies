import React from 'react';

export enum View {
  HOME = 'HOME',
  PRIVACY = 'PRIVACY',
  TERMS = 'TERMS',
  CONTACT = 'CONTACT'
}

export interface SectionProps {
  title: string;
  lastUpdated?: string;
  children: React.ReactNode;
}