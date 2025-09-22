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
  content: JSX.Element;
  summary: string;
  quiz: Question[];
}
