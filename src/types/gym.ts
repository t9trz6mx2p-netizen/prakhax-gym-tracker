export interface Set {
  id: string;
  reps: number;
  weight: number;
  completed: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  category: 'Strength' | 'Cardio' | 'Flexibility';
  muscleGroup: string;
}

export interface WorkoutExercise extends Exercise {
  sets: Set[];
}

export interface Workout {
  id: string;
  date: string;
  title: string;
  exercises: WorkoutExercise[];
  duration: number; // in minutes
}

export interface UserStats {
  totalWorkouts: number;
  totalWeightLifted: number;
  activeStreak: number;
  topExercise: string;
}