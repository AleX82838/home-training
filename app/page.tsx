'use client'
import BottomNav from '../components/BottomNav'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Dumbbell,
  Flame,
  Calendar,
  Users,
} from 'lucide-react'

const workouts = [
  {
    day: 'Lunes',
    title: 'Empuje',
    route: '/workout',
  },
  {
    day: 'Martes',
    title: 'Tirón',
    route: '',
  },
  {
    day: 'Miércoles',
    title: 'Pendiente',
    route: '',
  },
  {
    day: 'Jueves',
    title: 'Pendiente',
    route: '',
  },
  {
    day: 'Viernes',
    title: 'Pendiente',
    route: '',
  },
  {
    day: 'Sábado',
    title: 'Descanso',
    route: '',
  },
  {
    day: 'Domingo',
    title: 'Descanso',
    route: '',
  },
]

const phrases = [
  'Disciplina mata motivación.',
  'Hoy toca mejorar.',
  'No falles el entrenamiento.',
  'Hazlo aunque no tengas ganas.',
  'Cada serie cuenta.',
]

export default function Home() {
  const phrase = phrases[0]

  const vibrate = () => {
    navigator.vibrate(100)
  }

  return (
    <main className='min-h-screen pb-32 bg-black text-white p-6'>
      <div className='max-w-md mx-auto'>
        
        <div className='mb-8'>
          <h1 className='text-5xl font-black tracking-tight'>
            Home Training
          </h1>

          <p className='text-zinc-500 mt-2'>
            Alexander & Heber
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='bg-white text-black rounded-3xl p-5 mb-8'
        >
          <div className='flex items-center gap-3 mb-2'>
            <Flame size={22} />

            <h2 className='font-bold text-lg'>
              Motivación del día
            </h2>
          </div>

          <p className='font-semibold'>
            {phrase}
          </p>
        </motion.div>

        <div className='space-y-4'>
          {workouts.map((workout, index) => {
            const card = (
              <motion.div
                whileTap={{ scale: 0.97 }}
                onClick={vibrate}
                className='bg-zinc-900 border border-zinc-800 rounded-3xl p-5'
              >
                <div className='flex items-center justify-between'>
                  <div>
                    <h2 className='text-2xl font-bold'>
                      {workout.day}
                    </h2>

                    <p className='text-zinc-400 mt-1'>
                      {workout.title}
                    </p>
                  </div>

                  <div className='bg-black rounded-2xl p-3'>
                    <Dumbbell />
                  </div>
                </div>
              </motion.div>
            )

            if (workout.route) {
              return (
                <Link
                  key={index}
                  href={workout.route}
                >
                  {card}
                </Link>
              )
            }

            return (
              <div key={index}>
                {card}
              </div>
            )
          })}
        </div>

        <div className='grid grid-cols-3 gap-4 mt-8'>
          <div className='bg-zinc-900 rounded-2xl p-4 text-center'>
            <Calendar className='mx-auto mb-2' />

            <p className='text-sm text-zinc-400'>
              Rutinas
            </p>
          </div>

          <div className='bg-zinc-900 rounded-2xl p-4 text-center'>
            <Flame className='mx-auto mb-2' />

            <p className='text-sm text-zinc-400'>
              Rachas
            </p>
          </div>

          <div className='bg-zinc-900 rounded-2xl p-4 text-center'>
            <Users className='mx-auto mb-2' />

            <p className='text-sm text-zinc-400'>
              Social
            </p>
          </div>
        </div>

      </div>
      <BottomNav />
    </main>
  )
}