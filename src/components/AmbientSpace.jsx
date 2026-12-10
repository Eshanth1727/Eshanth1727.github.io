import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import WebGLErrorBoundary from './WebGLErrorBoundary.jsx'

function StarField({ scrollRef, pointerRef, reducedMotion }) {
  const groupRef = useRef()
  const pointsRef = useRef()

  const { positions, colors } = useMemo(() => {
    const count = 420
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#d8d2c7'),
      new THREE.Color('#9ea6bf'),
      new THREE.Color('#cbb695'),
      new THREE.Color('#b6bccb'),
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      pos[i3] = (Math.random() - 0.5) * 28
      pos[i3 + 1] = (Math.random() - 0.5) * 22
      pos[i3 + 2] = (Math.random() - 0.5) * 18 - 2

      const c = palette[i % palette.length]
      col[i3] = c.r
      col[i3 + 1] = c.g
      col[i3 + 2] = c.b
    }

    return { positions: pos, colors: col }
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current || !pointsRef.current) return
    const scroll = scrollRef.current
    const pointer = pointerRef.current

    if (!reducedMotion) {
      pointsRef.current.rotation.y += delta * 0.018
      pointsRef.current.rotation.x += delta * 0.008
    }

    const targetX = pointer.x * 0.45
    const targetY = -pointer.y * 0.35 + scroll * 1.6
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.04)
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05)
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, scroll * 0.14, 0.04)
  })

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.042}
          vertexColors
          transparent
          opacity={0.34}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}

export default function AmbientSpace() {
  const scrollRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onMq = (e) => setReducedMotion(e.matches)
    mq.addEventListener?.('change', onMq)

    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollRef.current = window.scrollY / maxScroll
    }

    const onPointerMove = (e) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      mq.removeEventListener?.('change', onMq)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
    }
  }, [])

  return (
    <div className="ambient-space" aria-hidden="true">
      <WebGLErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 8], fov: 50 }}
            dpr={[1, 1.5]}
            gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
          >
            <StarField scrollRef={scrollRef} pointerRef={pointerRef} reducedMotion={reducedMotion} />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  )
}
