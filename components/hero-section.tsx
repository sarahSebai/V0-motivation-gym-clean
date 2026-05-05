"use client"

<<<<<<< HEAD
import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"
=======
import { useEffect, useState, useRef } from "react"
import { ChevronDown } from "lucide-react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Text3D, Center, Environment } from "@react-three/drei"
import * as THREE from "three"

function AnimatedText3D() {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      // Slight rotation on hover
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, hovered ? 0.1 : 0, 0.05)
    }
  })

  return (
    <group ref={groupRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <Center position={[0, 0.8, 0]}>
        <Text3D
          font="/fonts/Inter_Bold.json"
          size={0.8}
          height={0.2}
          bevelEnabled
          bevelSize={0.02}
          bevelThickness={0.02}
        >
          ONE MORE
          <meshStandardMaterial
            color="#d4af37"
            metalness={0.9}
            roughness={0.1}
            emissive="#d4af37"
            emissiveIntensity={0.2}
          />
        </Text3D>
      </Center>
      <Center position={[0, -0.5, 0]}>
        <Text3D
          font="/fonts/Inter_Bold.json"
          size={1.2}
          height={0.3}
          bevelEnabled
          bevelSize={0.03}
          bevelThickness={0.03}
        >
          REP
          <meshStandardMaterial
            color="#d4af37"
            metalness={1}
            roughness={0.05}
            emissive="#d4af37"
            emissiveIntensity={0.3}
          />
        </Text3D>
      </Center>
    </group>
  )
}
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
<<<<<<< HEAD
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">

      {/* Background */}
      <div
        className="absolute inset-0 z-0 opacity-80"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        {/* IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/image.png')`,
          }}
        />

        {/* OVERLAY CLEAN (FIX TAILWIND WARNING) */}
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 text-center px-6 max-w-4xl">

        <p className="text-yellow-500 tracking-[0.4em] text-xs md:text-sm mb-6">
          DISCIPLINE IS FREEDOM
        </p>

        <h1 className="text-5xl md:text-8xl font-bold text-white mb-6">
          ONE MORE REP
        </h1>

        <p className="text-gray-300 text-base md:text-xl max-w-2xl mx-auto mb-10">
          To get something you never had, you have to do something you never did.
        </p>

        <div className="flex justify-center gap-4">
          <button className="px-6 py-3 bg-yellow-500 text-black font-semibold rounded-md">
            START DISCIPLINE
          </button>
          <button className="px-6 py-3 border border-gray-600 text-white rounded-md">
            WATCH JOURNEY
          </button>
        </div>

      </div>

      {/* SCROLL */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-gray-400" />
      </div>

    </section>
  )
}
=======
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with fog effect */}
      <div className="absolute inset-0 z-0" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/dark-foggy-gym-with-dramatic-lighting-smoke-and-we.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 fog-overlay" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Pre-headline */}
        <p className="text-primary tracking-[0.3em] text-sm md:text-base mb-4 animate-fade-in">DISCIPLINE IS FREEDOM</p>

        <div className="h-[200px] sm:h-[280px] md:h-[350px] lg:h-[400px] w-full mb-6">
          <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
            <ambientLight intensity={0.3} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={0.5} color="#d4af37" />
            <pointLight position={[0, 0, 5]} intensity={0.5} color="#ffffff" />
            <AnimatedText3D />
            <Environment preset="studio" />
          </Canvas>
        </div>

        {/* Subheadline */}
        <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 font-[family-name:var(--font-body)] leading-relaxed">
          {"To get something you never had, you have to do something you never did."}
        </p>

        {/* Stats - translated to French */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-12">
          <div className="text-center">
            <p className="text-3xl md:text-5xl text-primary mb-1">10K+</p>
            <p className="text-xs md:text-sm text-muted-foreground tracking-wider">TRANSFORMÉS</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-5xl text-primary mb-1">15+</p>
            <p className="text-xs md:text-sm text-muted-foreground tracking-wider">ANNÉES</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-5xl text-primary mb-1">100%</p>
            <p className="text-xs md:text-sm text-muted-foreground tracking-wider">DÉVOUEMENT</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </div>
    </section>
  )
}
>>>>>>> 9dcc9c419f8ab8b61e1e79f1ab66eacb791ebd72
