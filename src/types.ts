export interface Review {
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
}
export interface Teacher {
  name: string;
  surname: string;
  languages: string[];
  levels: string[];
  rating: number;
  reviews: Review[];
  price_per_hour: number;
  lessons_done: number;
  avatar_url: string;
  lesson_info: string;
  conditions: string[];
  experience: string;
}
export interface TeacherRecord extends Teacher {
  id: string;
}
export interface Filters {
  language: string;
  level: string;
  price: string;
}
export interface TeacherPage {
  items: TeacherRecord[];
  cursor: string | null;
  hasMore: boolean;
}
export interface AppUser {
  uid: string;
  name: string;
  email: string;
}
