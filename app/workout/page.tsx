'use client'
import BottomNav from '../../components/BottomNav'
import { useState } from 'react'
import { Check, Timer } from 'lucide-react'
import { motion } from 'framer-motion'
import { useWorkoutStore } from '../../store/workoutStore'

const mondayWorkout = [
  'Press inclinado',
  'Fondos',
  'Aperturas',
  'Press banca',
  'Press militar',
  'Elevaciones laterales',
  'Aperturas inversas',
  'Press francés',
  'Flexión diamante',
]

export default function WorkoutPage() {
  const { completed, toggleExercise } = useWorkoutStore()

  const [seconds, setSeconds] = useState(90)

  const vibrate = () => {
    navigator.vibrate(120)
  }

  const startTimer = () => {
    let time = seconds

    const interval = setInterval(() => {
      time--

      setSeconds(time)

      if (time <= 0) {
        clearInterval(interval)

        const audio = new Audio(
          'https://actions.google.com/sounds/v1/alarms/beep_short.ogg'
        )

        audio.play()

        navigator.vibrate([200, 100, 200])

        setSeconds(90)
      }
    }, 1000)
  }

  const progress =
    (completed.length / mondayWorkout.length) * 100

  return (
    <main className='min-h-screen pb-32 bg-black text-white p-6'>
      <div className='max-w-md mx-auto'>

        <h1 className='text-4xl font-black mb-2'>
          Rutina Empuje
        </h1>

        <p className='text-zinc-500 mb-6'>
          Lunes · Alexander & Heber
        </p>

        <div className='bg-zinc-900 rounded-3xl p-4 mb-6'>
          <div className='flex justify-between mb-2'>
            <span>Progreso</span>
            <span>{Math.round(progress)}%</span>
          </div>

          <div className='w-full bg-zinc-800 rounded-full h-3'>
            <div
              className='bg-white h-3 rounded-full transition-all'
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className='bg-zinc-900 rounded-3xl p-5 mb-6'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <Timer />
              <p className='font-bold'>
                Descanso
              </p>
            </div>

            <p className='text-2xl font-black'>
              {seconds}s
            </p>
          </div>

          <button
            onClick={startTimer}
            className='mt-4 w-full bg-white text-black rounded-2xl p-3 font-bold'
          >
            Iniciar temporizador
          </button>
        </div>

        <div className='space-y-4'>
          {mondayWorkout.map((exercise) => {
            const isCompleted =
              completed.includes(exercise)

            return (
              <motion.div
                whileTap={{ scale: 0.97 }}
                key={exercise}
                onClick={() => {
                  toggleExercise(exercise)
                  vibrate()
                }}
                className={`rounded-3xl p-5 border transition-all ${
                  isCompleted
                    ? 'bg-white text-black border-white'
                    : 'bg-zinc-900 border-zinc-800'
                }`}
              >
                <div className='flex items-center justify-between'>
                  <div>
                    <h2 className='text-xl font-bold'>
                      {exercise}
                    </h2>

                    <p
                      className={`mt-1 ${
                        isCompleted
                          ? 'text-zinc-700'
                          : 'text-zinc-500'
                      }`}
                    >
                      3 series
                    </p>
                  </div>

                  {isCompleted && <Check />}
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
      <BottomNav />
    </main>
  )
}