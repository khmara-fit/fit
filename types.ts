import React from 'react';

export interface Testimonial {
  id: number;
  name: string;
  result: string;
  image: string;
  quote: string;
}

export interface Benefit {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PlanItem {
  name: string;
  included: boolean;
}