const STORAGE_KEY = 'flexflow_workouts';

const initialWorkouts = [
  { id: '1', title: 'Leg Day', date: 'May 20, 2024', duration: '75m', exercises: 6, volume: '8,400kg' },
  { id: '2', title: 'Pull Day', date: 'May 18, 2024', duration: '60m', exercises: 5, volume: '5,200kg' },
  { id: '3', title: 'Push Day', date: 'May 15, 2024', duration: '65m', exercises: 7, volume: '6,100kg' },
];

export const getWorkouts = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : initialWorkouts;
};

export const saveWorkout = (workout) => {
  const workouts = getWorkouts();
  const newWorkouts = [workout, ...workouts];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newWorkouts));
  return newWorkouts;
};

export const getWorkoutById = (id) => {
  return getWorkouts().find(w => w.id === id);
};