'use client'

import Link from 'next/link'
import {
  Home,
  Dumbbell,
  BarChart3,
} from 'lucide-react'

export default function BottomNav() {
  return (
    <div className='fixed bottom-0 left-0 right-0 bg-zinc-950 border-t border-zinc-800'>
      <div className='max-w-md mx-auto grid grid-cols-3 py-4'>
        
        <Link
          href='/'
          className='flex flex-col items-center text-zinc-400'
        >
          <Home size={22} />
          <span className='text-xs mt-1'>
            Inicio
          </span>
        </Link>

        <Link
          href='/workout'
          className='flex flex-col items-center text-zinc-400'
        >
          <Dumbbell size={22} />
          <span className='text-xs mt-1'>
            Entreno
          </span>
        </Link>

        <Link
          href='/stats'
          className='flex flex-col items-center text-zinc-400'
        >
          <BarChart3 size={22} />
          <span className='text-xs mt-1'>
            Stats
          </span>
        </Link>

      </div>
    </div>
  )
}