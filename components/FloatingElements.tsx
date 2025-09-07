'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function FloatingElements() {
  const containerRef = useRef<HTMLDivElement>(null)

  const elements = [
    { id: 1, shape: 'cube', color: 'from-cyan-400 to-blue-500', delay: 0, duration: 20 },
    { id: 2, shape: 'sphere', color: 'from-purple-400 to-pink-500', delay: 2, duration: 25 },
    { id: 3, shape: 'pyramid', color: 'from-green-400 to-emerald-500', delay: 4, duration: 18 },
    { id: 4, shape: 'torus', color: 'from-orange-400 to-red-500', delay: 6, duration: 22 },
    { id: 5, shape: 'octahedron', color: 'from-indigo-400 to-purple-500', delay: 8, duration: 30 },
  ]

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className={`absolute w-32 h-32 opacity-20 ${element.color} bg-gradient-to-br rounded-lg`}
          style={{
            left: `${20 + (element.id * 15)}%`,
            top: `${30 + (element.id * 10)}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotateX: [0, 360],
            rotateY: [0, 360],
            rotateZ: [0, 180],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: element.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: element.delay,
          }}
        >
          {/* 3D Cube */}
          {element.shape === 'cube' && (
            <div className="relative w-full h-full transform-style-preserve-3d">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-80 transform rotate-y-0" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-60 transform rotate-y-90 translate-z-32" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-60 transform rotate-y-180 translate-z-32" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-60 transform rotate-y-270 translate-z-32" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-60 transform rotate-x-90 translate-z-32" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-500 opacity-60 transform rotate-x-270 translate-z-32" />
            </div>
          )}

          {/* 3D Sphere */}
          {element.shape === 'sphere' && (
            <div className="relative w-full h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-80" />
              <div className="absolute inset-2 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-60" />
              <div className="absolute inset-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-40" />
              <div className="absolute inset-6 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-20" />
            </div>
          )}

          {/* 3D Pyramid */}
          {element.shape === 'pyramid' && (
            <div className="relative w-full h-full">
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-16 border-r-16 border-b-32 border-transparent border-b-green-400 opacity-80" />
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-12 border-r-12 border-b-24 border-transparent border-b-emerald-400 opacity-60" />
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-16 border-transparent border-b-green-500 opacity-40" />
            </div>
          )}

          {/* 3D Torus */}
          {element.shape === 'torus' && (
            <div className="relative w-full h-full">
              <div className="absolute inset-0 rounded-full border-8 border-orange-400 opacity-80" />
              <div className="absolute inset-4 rounded-full border-6 border-red-400 opacity-60" />
              <div className="absolute inset-8 rounded-full border-4 border-orange-500 opacity-40" />
            </div>
          )}

          {/* 3D Octahedron */}
          {element.shape === 'octahedron' && (
            <div className="relative w-full h-full">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-16 border-r-16 border-b-16 border-transparent border-b-indigo-400 opacity-80" />
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-16 border-r-16 border-t-16 border-transparent border-t-purple-400 opacity-80" />
              <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-0 h-0 border-t-16 border-b-16 border-r-16 border-transparent border-r-indigo-500 opacity-60" />
              <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-0 h-0 border-t-16 border-b-16 border-l-16 border-transparent border-l-purple-500 opacity-60" />
            </div>
          )}
        </motion.div>
      ))}

      {/* Floating Data Streams */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`stream-${i}`}
          className="absolute w-1 h-20 bg-gradient-to-b from-cyan-400 to-transparent opacity-30"
          style={{
            left: `${10 + (i * 20)}%`,
            top: '0%',
          }}
          animate={{
            y: ['-100vh', '100vh'],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: "linear",
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Holographic Grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse" />
        <div className="w-full h-full bg-gradient-to-b from-transparent via-purple-400 to-transparent animate-pulse" />
      </div>
    </div>
  )
}
