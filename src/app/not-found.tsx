import type { Metadata } from 'next'
import { setBaseMetadata } from '@/lib/utils'

export const metadata: Metadata = setBaseMetadata('Not Found', "This page doesn't exist.")

export default function() {
  return (
    <main className='flex min-h-svh flex-col items-center justify-center'>
      <div className='flex gap-2 md:gap-3 lg:gap-4 items-center'>
        <p className='text-xl md:text-2xl lg:text-3xl'>404</p>
        <p className='text-lg md:text-xl lg:text-2xl'>Not Found</p>
      </div>
    </main>
  )
}
