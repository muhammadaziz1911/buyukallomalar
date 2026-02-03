
export enum Category {
  MATEMATIKA = 'Matematika',
  FIZIKA = 'Fizika',
  ALLOMALAR = 'Buyuk allomalar'
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  phone: string;
  course: string;
  group: string;
  login: string;
  password?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Question {
  id: string;
  category: Category;
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
}

export interface TestResult {
  userId: string;
  score: number;
  timeSpent: number; // in seconds
  completedAt: string;
  answers: Record<string, string>;
}

export interface AppStats {
  totalUsers: number;
  testsTaken: number;
  todayUsers: number;
}
