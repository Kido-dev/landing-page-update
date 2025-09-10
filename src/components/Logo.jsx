import React from 'react'
import { Hammer, Wrench } from 'lucide-react'

const Logo = ({ size = 80 }) => {
  return (
    <div className="relative">
      <div 
        className="rounded-full bg-primary-gold flex items-center justify-center shadow-lg"
        style={{ width: size, height: size }}
      >
        {/* Hammer - rotated -45 degrees */}
        <Hammer 
          size={size * 0.4} 
          className="absolute text-primary-gray transform -rotate-45" 
        />
        {/* Wrench - rotated 45 degrees */}
        <Wrench 
          size={size * 0.4} 
          className="absolute text-primary-gray transform rotate-45" 
        />
      </div>
      {/* Glow effect */}
      <div 
        className="absolute inset-0 rounded-full bg-primary-gold opacity-20 blur-lg animate-pulse"
        style={{ width: size, height: size }}
      />
    </div>
  )
}

export default Logo