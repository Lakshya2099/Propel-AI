'use client'

import { Suspense, lazy } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  return (
    <Suspense 
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></span>
        </div>
      }
    >
      <Spline 
        scene={scene}
        className={className}
      />
    </Suspense>
  )
}

