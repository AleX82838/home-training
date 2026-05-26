import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WorkoutState {
  completed: string[]
  toggleExercise: (exercise: string) => void
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set) => ({
      completed: [],

      toggleExercise: (exercise) =>
        set((state) => ({
          completed: state.completed.includes(exercise)
            ? state.completed.filter((e) => e !== exercise)
            : [...state.completed, exercise],
        })),
    }),
    {
      name: 'home-training-storage',
    }
  )
)