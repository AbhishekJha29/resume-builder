import React from 'react'
import CornerElement from './CornerElement'
import { Button } from './ui/button'
import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'

const NoFitnessPlan = () => {
  return (
    <div className='relative backdrop-blur-sm border border-border rounded-lg p-10 text-center'>
      <CornerElement/>
      <h2 className='text-2xl font-bold mb-4 font-mono'>
        <span className='text-primary'>No</span> Career/Resume plans yet
      </h2>

      <p className='text-muted-foreground mb-6 max-w-md mx-auto'>
        Start by creating a personalised Career/Resume plan tailored to your specific goals and 
        needs
      </p>
      <Button size="lg" asChild className='relative overflow-hidden bg-primary-foreground px-8 py-6 text-lg font-medium'>
        <Link href="/generate-program">
        <span className='realtive items-center'>
            Create Your first Plan 
            <ArrowRightIcon className='ml-2 h-5 w-5'/>
        </span>
        </Link>
      </Button>
    </div>
  )
}

export default NoFitnessPlan
