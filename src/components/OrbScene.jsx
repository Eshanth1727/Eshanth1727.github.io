import { Canvas, useFrame } from '@react-three/fiber'
import {
  Environment,
  Float,
  Lightformer,
  MeshDistortMaterial,
  OrbitControls,
  Sparkles,
} from '@react-three/drei'
import { Suspense, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import WebGLErrorBoundary from './WebGLErrorBoundary.jsx'

const MODES = [
  { id: 'core', label: 'Liquid Core' },
  { id: 'lattice', label: 'Data Lattice' },
  { id: 'prism', label: 'Orbital Prism' },
]

function LiquidCore({ pointer }) {
  const coreRef = useRef()
  const shellRef = useRef()

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.16
      coreRef.current.rotation.x = THREE.MathUtils.lerp(
        coreRef.current.rotation.x,
        Math.sin(t * 0.25) * 0.16 + pointer.current.y * 0.2,
        0.06
      )
    }
    if (shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.1
      shellRef.current.rotation.z += delta * 0.07
    }
  })

  return (
    <Float speed={1.3} rotationIntensity={0.22} floatIntensity={0.45}>
      <group>
        <mesh ref={coreRef} scale={1.38}>
          <icosahedronGeometry args={[1, 6]} />
          <MeshDistortMaterial
            color="#95a5ff"
            roughness={0.14}
            metalness={0.82}
            distort={0.32}
            speed={1.4}
            envMapIntensity={1.5}
          />
        </mesh>

        <mesh ref={shellRef} scale={1.68}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color="#b7c3ff" wireframe transparent opacity={0.18} />
        </mesh>

        <mesh scale={0.72}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color="#7be0d6" transparent opacity={0.16} />
        </mesh>
      </group>
    </Float>
  )
}

function DataLattice({ pointer }) {
  const groupRef = useRef()
  const innerRef = useRef()

  const { nodes, linePositions } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.52, 1)
    const posAttr = geo.attributes.position
    const unique = []
    const seen = new Set()

    for (let i = 0; i < posAttr.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(posAttr, i)
      const key = `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`
      if (!seen.has(key)) {
        seen.add(key)
        unique.push(v)
      }
    }

    const segments = []
    for (let i = 0; i < unique.length; i++) {
      for (let j = i + 1; j < unique.length; j++) {
        if (unique[i].distanceTo(unique[j]) < 1.05) {
          segments.push(
            unique[i].x,
            unique[i].y,
            unique[i].z,
            unique[j].x,
            unique[j].y,
            unique[j].z
          )
        }
      }
    }

    return {
      nodes: unique,
      linePositions: new Float32Array(segments),
    }
  }, [])

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.22
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        Math.sin(state.clock.elapsedTime * 0.3) * 0.15 + pointer.current.y * 0.22,
        0.06
      )
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.28
      innerRef.current.rotation.z += delta * 0.14
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group ref={groupRef}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={linePositions.length / 3}
              array={linePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#9aa9ff" transparent opacity={0.45} />
        </lineSegments>

        {nodes.map((pos, idx) => (
          <mesh key={idx} position={[pos.x, pos.y, pos.z]}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.065 : 0.04, 14, 14]} />
            <meshBasicMaterial color={idx % 4 === 0 ? '#8ef0e3' : '#d8e0ff'} />
          </mesh>
        ))}

        <mesh ref={innerRef} scale={0.78}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#8e9eff"
            metalness={0.88}
            roughness={0.14}
            emissive="#3b4999"
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>
    </Float>
  )
}

function OrbitalPrism({ pointer }) {
  const outerRef = useRef()
  const innerRef = useRef()

  useFrame((state, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.24
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        0.3 + pointer.current.y * 0.25,
        0.06
      )
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.35
      innerRef.current.rotation.z += delta * 0.18
    }
  })

  return (
    <Float speed={1.25} rotationIntensity={0.25} floatIntensity={0.45}>
      <group>
        <mesh ref={outerRef} scale={1.48}>
          <octahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#a9b7ff"
            roughness={0.08}
            metalness={0.65}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.6}
            flatShading
          />
        </mesh>

        <mesh scale={1.74} rotation={[0.4, 0.2, 0]}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#8ae8db" wireframe transparent opacity={0.22} />
        </mesh>

        <mesh ref={innerRef} scale={0.68}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#7fe2d6"
            emissive="#4a5cc7"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      </group>
    </Float>
  )
}

function Orbit({ radius, speed, tiltX = 0, tiltY = 0.25, opacity = 0.3, satelliteColor = '#dce2ff' }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed
  })

  return (
    <group ref={ref} rotation={[tiltX, tiltY, 0]}>
      <mesh>
        <torusGeometry args={[radius, 0.007, 10, 180]} />
        <meshBasicMaterial color="#a9b6ff" transparent opacity={opacity} />
      </mesh>
      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[0.042, 16, 16]} />
        <meshBasicMaterial color={satelliteColor} />
      </mesh>
      <mesh position={[-radius, 0, 0]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshBasicMaterial color="#aebaff" transparent opacity={0.75} />
      </mesh>
    </group>
  )
}

function Rig({ mode, pointer }) {
  const rigRef = useRef()

  useFrame(() => {
    if (!rigRef.current) return
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      pointer.current.x * 0.28,
      0.05
    )
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      -pointer.current.y * 0.18,
      0.05
    )
  })

  return (
    <group ref={rigRef}>
      {mode === 'core' && <LiquidCore pointer={pointer} />}
      {mode === 'lattice' && <DataLattice pointer={pointer} />}
      {mode === 'prism' && <OrbitalPrism pointer={pointer} />}

      <Orbit radius={2.12} speed={0.14} tiltX={0.42} tiltY={0.28} opacity={0.44} satelliteColor="#8ff0e4" />
      <Orbit radius={2.48} speed={-0.1} tiltX={1.18} tiltY={-0.32} opacity={0.24} satelliteColor="#dce2ff" />
      <Orbit radius={2.82} speed={0.07} tiltX={-0.72} tiltY={0.65} opacity={0.14} satelliteColor="#aebaff" />
    </group>
  )
}

function StudioEnvironment() {
  return (
    <Environment resolution={256}>
      <group rotation={[-Math.PI / 3, 0, 0]}>
        <Lightformer form="circle" intensity={3.5} color="#c2cdff" scale={6} position={[0, 4, -4]} />
        <Lightformer form="rect" intensity={2.4} color="#7fe3d8" scale={[8, 2, 1]} position={[-5, 1, 2]} />
        <Lightformer form="rect" intensity={2.2} color="#6d7be0" scale={[8, 3, 1]} position={[5, -2, 3]} />
        <Lightformer form="ring" intensity={1.6} color="#eef1ff" scale={4} position={[0, -4, 4]} />
      </group>
    </Environment>
  )
}

function OrbFallback() {
  return (
    <div className="orb-fallback" aria-hidden="true">
      <div className="orb-fallback-core" />
      <div className="orb-fallback-ring ring-a" />
      <div className="orb-fallback-ring ring-b" />
    </div>
  )
}

export default function OrbScene() {
  const [mode, setMode] = useState('core')
  const pointer = useRef({ x: 0, y: 0 })

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointer.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    }
  }

  const handlePointerLeave = () => {
    pointer.current = { x: 0, y: 0 }
  }

  return (
    <div
      className="orb-scene-wrapper"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="orb-scene" aria-label="Interactive 3D sculpture — drag to orbit">
        <WebGLErrorBoundary fallback={<OrbFallback />}>
          <Suspense fallback={<OrbFallback />}>
            <Canvas
              camera={{ position: [0, 0, 6.4], fov: 42 }}
              dpr={[1, 1.8]}
              gl={{ antialias: true, alpha: true }}
            >
              <ambientLight intensity={0.65} />
              <pointLight position={[4, 3, 4]} intensity={26} color="#b2bfff" />
              <pointLight position={[-4, -2.5, 3]} intensity={16} color="#5cd6cb" />
              <pointLight position={[0, -4, -3]} intensity={12} color="#6370d6" />
              <Rig mode={mode} pointer={pointer} />
              <Sparkles count={70} scale={6.8} size={1.45} speed={0.22} opacity={0.48} color="#cbd4ff" />
              <StudioEnvironment />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.055}
                autoRotate
                autoRotateSpeed={0.55}
                rotateSpeed={0.65}
              />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      </div>

      <div className="orb-controls" role="group" aria-label="3D visualization mode">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={mode === item.id ? 'orb-pill active' : 'orb-pill'}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}
