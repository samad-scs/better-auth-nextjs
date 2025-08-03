import { LockIcon } from 'lucide-react'
import React from 'react'

export const metadata = {
  title: 'Dashboard',
  description: 'This is the protected route'
}

const Page = () => {
  return (
    <div className='flex h-screen w-screen flex-col items-center justify-center gap-10 text-center'>
      <LockIcon className='text-muted-foreground size-10' />
      <h2 className='text-2xl font-bold'>Dashboard</h2>

      <p>This is a protected route</p>
    </div>
  )
}

export default Page
