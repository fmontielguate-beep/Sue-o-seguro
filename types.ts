
// Fix: Import React to make the JSX namespace available in this file.
import React from 'react';

export interface Question {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface ModuleData {
  title: string;
  // Fix: Changed type from JSX.Element to React.ReactNode to resolve "Cannot find namespace 'JSX'" error.
  content: React.ReactNode;
  summary: string;
  quiz: Question[];
}

export interface User {
  firstName: string;
  lastName: string;
  professionalId: string;
}