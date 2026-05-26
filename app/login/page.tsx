'use client'

import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const login = async () => {
    setLoading(true)

    const { error } = await supabase.auth.signInWithOtp({
      email,
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Revisa tu correo para iniciar sesión')
    }

    setLoading(false)
  }

  return (
    <main className='min-h-screen bg-black text-white flex items-center justify-center p-6'>
      <div className='bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-sm'>
        
        <h1 className='text-4xl font-black mb-2'>
          Home Training
        </h1>

        <p className='text-zinc-500 mb-8'>
          Alexander & Heber
        </p>

        <input
          type='email'
          placeholder='Correo electrónico'
          className='w-full bg-black border border-zinc-700 rounded-2xl p-4 mb-4 outline-none'
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={login}
          disabled={loading}
          className='w-full bg-white text-black rounded-2xl p-4 font-bold'
        >
          {loading ? 'Entrando...' : 'Iniciar sesión'}
        </button>

      </div>
    </main>
  )
}