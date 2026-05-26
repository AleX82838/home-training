'use client'

import BottomNav from '../../components/BottomNav'

export default function StatsPage() {
  return (
    <main className='min-h-screen bg-black text-white p-6 pb-32'>
      <div className='max-w-md mx-auto'>

        <h1 className='text-4xl font-black mb-8'>
          Estadísticas
        </h1>

        <div className='space-y-4'>

          <div className='bg-zinc-900 rounded-3xl p-6'>
            <p className='text-zinc-500 mb-2'>
              Entrenamientos
            </p>

            <h2 className='text-5xl font-black'>
              12
            </h2>
          </div>

          <div className='bg-zinc-900 rounded-3xl p-6'>
            <p className='text-zinc-500 mb-2'>
              Racha actual
            </p>

            <h2 className='text-5xl font-black'>
              5 días
            </h2>
          </div>

          <div className='bg-zinc-900 rounded-3xl p-6'>
            <p className='text-zinc-500 mb-2'>
              Ejercicios completados
            </p>

            <h2 className='text-5xl font-black'>
              48
            </h2>
          </div>

        </div>

      </div>

      <BottomNav />
    </main>
  )
}