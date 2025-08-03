import { Button } from '@/components/ui/button'
import { LockOpenIcon } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className='flex h-screen w-screen flex-col items-center justify-center gap-10 text-center'>
      <LockOpenIcon className='text-muted-foreground size-10' />
      <div className='flex flex-col items-center justify-center gap-2'>
        <h2 className='text-2xl font-bold'>Home page</h2>
        <p>This is a public route</p>
      </div>

      <div className='flex items-center justify-center gap-3'>
        <Link href='/login'>
          <Button>Visit Login Page</Button>
        </Link>
        <Link href='/dashboard'>
          <Button>Visit Dashboard Page</Button>
        </Link>
      </div>
    </div>
  )
}
