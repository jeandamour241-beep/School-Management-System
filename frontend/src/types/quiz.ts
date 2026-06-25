export interface Option {
  text: string;
  isCorrect: boolean;
}

export interface Question {
  text: string;
  type: string;
  options: Option[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  isAvailable: boolean;
  createdAt: string;

  questions: Question[];
}
