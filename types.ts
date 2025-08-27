export interface AircraftQuizData {
  name: string;
  distractors: string[];
  hint: string;
}

export type Difficulty = 'Cadet' | 'Pilot' | 'Ace';

export interface Course {
  id: string;
  name: string;
  description: string;
  cost: number;
  contentPrompt: string;
}

export interface User {
  username: string;
  // Note: Storing passwords directly is insecure. In a real application,
  // this would be a securely hashed password handled by a backend server.
  password: string; 
  skyCredits: number;
  purchasedCourses: string[];
}

export enum GameStatus {
  LOGIN,
  REGISTER,
  SELECTION,
  FLIGHT_SCHOOL,
  LOADING,
  READY,
  ANSWERED,
  ERROR,
}

export interface SkyCreditPackage {
  credits: number;
  price: number;
  bestValue: boolean;
}
