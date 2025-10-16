'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Sphere, Stars } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

gsap.registerPlugin(ScrollTrigger)

function Sun() {
  const sunRef = useRef<THREE.Mesh>(null!)
  useFrame((_, delta) => {
    sunRef.current.rotation.y += delta * 0.2
  })

  return (
    <Sphere ref={sunRef} args={[2, 64, 64]}>
      <meshStandardMaterial
        emissive={'#ff8a00'}
        emissiveIntensity={1.8}
        color={'#ffaa00'}
        roughness={0.3}
      />
    </Sphere>
  )
}

function Scene() {
  const { camera } = useThree()

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    })

    // Camera fly-through animation
    tl.to(camera.position, { z: 12, duration: 2 })
      .to(camera.position, { x: 4, y: 2, z: 18, duration: 3 })
      .to(camera.position, { x: -6, y: -1, z: 25, duration: 3 })
  }, [camera])

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight intensity={2.5} position={[0, 0, 0]} color={'#ffbb55'} />
      <Stars radius={300} depth={60} count={20000} factor={7} fade />
      <Sun />
      <EffectComposer>
        <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} />
      </EffectComposer>
    </>
  )
}

export default function Page() {
  return (
    <main className="relative h-[300vh] w-full">
      {/* 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <Scene />
      </Canvas>

      {/* Overlay UI */}
      <section className="absolute top-[25vh] left-[10vw] z-10 max-w-lg">
        <h1 className="text-6xl font-bold mb-4">☀️ The Sun</h1>
        <p className="text-gray-300 text-lg leading-relaxed">
          The Sun is the blazing heart of our Solar System — a sphere of plasma
          that radiates energy, fuels the planets, and defines time itself.
        </p>
      </section>

      <section className="absolute top-[150vh] left-[10vw] z-10 max-w-lg">
        <h2 className="text-5xl font-bold mb-4">Scroll to Explore →</h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          As you move through space, the camera glides past the Sun and into the
          cosmic depths. Each scroll reveals a new planet, a new story.
        </p>
      </section>
    </main>
  )
}
