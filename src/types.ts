export interface User {
  id: number;
  username: string;
  name: string;
  avatar: string;
  role: 'admin' | 'student';
  completed_lessons: string; // JSON string of string[]
  completed_practices: string; // JSON string of string[]
}

export type LessonType = 'integer' | 'rotational' | 'reflectional';
