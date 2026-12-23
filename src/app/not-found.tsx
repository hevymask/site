import { setBaseMetadata } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = setBaseMetadata({
  title: 'Not Found',
  description: "This page doesn't exist."
})

export default function() {
  return (
    <main className='flex min-h-svh flex-col items-center justify-center'>
      <div className='flex gap-3 items-center'>
        <p className='text-2xl'>404</p>
        <p className='text-xl'>Not Found</p>
      </div>
    </main>
  )
}
