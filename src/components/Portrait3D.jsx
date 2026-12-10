import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import WebGLErrorBoundary from './WebGLErrorBoundary.jsx'

const PORTRAIT_MODES = [
  { id: 'particles', label: '01 Kinetic' },
  { id: 'relief', label: '02 Relief' },
  { id: 'mono', label: '03 Lens' },
]

const RELIEF_VERTEX = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uTime;
  uniform float uPulseStart;

  varying vec2 vUv;
  varying float vLuma;
  varying float vDist;
  varying float vRing;

  void main() {
    vUv = uv;
    vec4 tex = texture2D(uTexture, uv);
    float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    vLuma = luma;

    float d = distance(uv, uPointer);
    vDist = d;

    float hoverWave = exp(-d * 6.0) * uHover * (0.1 + 0.025 * sin(d * 26.0 - uTime * 4.5));

    float pulseAge = uTime - uPulseStart;
    float pulseMask = step(0.0, pulseAge) * exp(-pulseAge * 1.9);
    float ring = exp(-pow((d - pulseAge * 0.8) * 9.5, 2.0)) * pulseMask;
    vRing = ring;

    vec3 pos = position;
    float centerWeight = smoothstep(0.78, 0.18, distance(uv, vec2(0.5, 0.48)));
    float breathe = sin(uTime * 1.05 + uv.x * 3.2 + uv.y * 2.4) * 0.012;
    pos.z += (luma * 0.22 * (0.45 + 0.55 * centerWeight)) + breathe + hoverWave + ring * 0.18;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const RELIEF_FRAGMENT = /* glsl */ `
  uniform sampler2D uTexture;
  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uTime;
  uniform float uMode;

  varying vec2 vUv;
  varying float vLuma;
  varying float vDist;
  varying float vRing;

  float roundedRectSDF(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 texel = vec2(1.0 / 240.0);
    vec3 col = texture2D(uTexture, vUv).rgb;

    float lL = dot(texture2D(uTexture, vUv - vec2(texel.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lR = dot(texture2D(uTexture, vUv + vec2(texel.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114));
    float lD = dot(texture2D(uTexture, vUv - vec2(0.0, texel.y)).rgb, vec3(0.299, 0.587, 0.114));
    float lU = dot(texture2D(uTexture, vUv + vec2(0.0, texel.y)).rgb, vec3(0.299, 0.587, 0.114));

    vec3 normal = normalize(vec3((lL - lR) * 2.8, (lD - lU) * 2.8, 1.0));
    vec3 lightDir = normalize(vec3((uPointer - 0.5) * 1.8 * uHover + vec2(0.25, 0.35), 1.0));
    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 halfDir = normalize(lightDir + viewDir);

    float diff = max(dot(normal, lightDir), 0.0);
    float spec = pow(max(dot(normal, halfDir), 0.0), 22.0) * (0.06 + 0.14 * uHover);

    vec3 shaded = col * (0.86 + diff * 0.2) + vec3(0.96, 0.89, 0.78) * spec;
    shaded += vec3(0.88, 0.82, 0.72) * vRing * 0.14;

    if (uMode > 0.5) {
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      float contrastLuma = smoothstep(0.04, 0.94, luma);
      vec3 mono = vec3(contrastLuma) * vec3(1.0, 0.98, 0.94);
      float lens = smoothstep(0.34, 0.08, vDist) * uHover;
      float lensRing = exp(-pow((vDist - 0.25) * 32.0, 2.0)) * uHover * 0.22;
      shaded = mix(mono, shaded, lens) + vec3(0.86, 0.78, 0.65) * lensRing;
    }

    float grain = (fract(sin(dot(vUv * 512.0 + fract(uTime * 0.1), vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 0.022;
    shaded += grain;

    float sdf = roundedRectSDF(vUv - 0.5, vec2(0.475), 0.045);
    float edgeMask = 1.0 - smoothstep(-0.015, 0.01, sdf);
    float vignette = smoothstep(0.76, 0.24, distance(vUv, vec2(0.5, 0.5)));
    shaded *= mix(0.84, 1.0, vignette);

    if (edgeMask < 0.01) discard;
    gl_FragColor = vec4(clamp(shaded, 0.0, 1.0), edgeMask);
  }
`

const PARTICLE_VERTEX = /* glsl */ `
  attribute vec3 aColor;
  attribute float aLuma;
  attribute float aSeed;

  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uTime;
  uniform float uPulseStart;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vEnergy;

  void main() {
    vec3 pos = position;
    vec2 pointerWorld = (uPointer - 0.5) * 3.15;

    float d = distance(pos.xy, pointerWorld);
    float influence = smoothstep(0.68, 0.0, d) * uHover;

    vec2 dir = normalize(pos.xy - pointerWorld + vec2(0.0001, 0.0002));
    vec2 swirl = vec2(-dir.y, dir.x);

    pos.xy += dir * influence * 0.38 + swirl * influence * 0.16;
    pos.z += aLuma * 0.46;
    pos.z += sin(uTime * 1.35 + aSeed * 6.2831) * 0.032;
    pos.z += influence * 0.48;

    float pulseAge = uTime - uPulseStart;
    float pulseMask = step(0.0, pulseAge) * exp(-pulseAge * 1.7);
    float dNorm = d / 3.15;
    float ring = exp(-pow((dNorm - pulseAge * 0.85) * 9.0, 2.0)) * pulseMask;
    pos.z += ring * 0.5;
    pos.xy += dir * ring * 0.18;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float size = (3.05 + aLuma * 1.15 + influence * 2.0 + ring * 2.2) * uPixelRatio;
    gl_PointSize = size * (4.6 / max(1.0, -mvPosition.z));

    vColor = aColor;
    vEnergy = clamp(influence + ring, 0.0, 1.0);
  }
`

const PARTICLE_FRAGMENT = /* glsl */ `
  varying vec3 vColor;
  varying float vEnergy;

  void main() {
    float dist = length(gl_PointCoord - 0.5);
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.16, dist) * (0.88 + 0.12 * vEnergy);
    vec3 col = mix(vColor, vColor * 1.18 + vec3(0.08, 0.06, 0.04), vEnergy * 0.55);
    gl_FragColor = vec4(col, alpha);
  }
`

function CornerBrackets() {
  const positions = useMemo(() => {
    const s = 1.66
    const b = 0.22
    const z = 0.16
    return new Float32Array([
      -s, s, z, -s + b, s, z,
      -s, s, z, -s, s - b, z,
      s, s, z, s - b, s, z,
      s, s, z, s, s - b, z,
      -s, -s, z, -s + b, -s, z,
      -s, -s, z, -s, -s + b, z,
      s, -s, z, s - b, -s, z,
      s, -s, z, s, -s + b, z,
    ])
  }, [])

  return (
    <lineSegments>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial color="#d2bd98" transparent opacity={0.42} />
    </lineSegments>
  )
}

function PortraitStage({ imageUrl, mode, pointerUvRef, hoverRef, pulseRef }) {
  const groupRef = useRef()
  const reliefMatRef = useRef()
  const particleMatRef = useRef()
  const { gl } = useThree()

  const [assets, setAssets] = useState(null)

  useEffect(() => {
    let active = true
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.src = imageUrl

    img.onload = () => {
      if (!active) return

      const texture = new THREE.Texture(img)
      texture.needsUpdate = true
      texture.minFilter = THREE.LinearFilter
      texture.magFilter = THREE.LinearFilter

      const grid = 132
      const canvas = document.createElement('canvas')
      canvas.width = grid
      canvas.height = grid
      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, grid, grid)
      const data = ctx.getImageData(0, 0, grid, grid).data

      const count = grid * grid
      const positions = new Float32Array(count * 3)
      const colors = new Float32Array(count * 3)
      const lumas = new Float32Array(count)
      const seeds = new Float32Array(count)

      let ptr = 0
      for (let row = 0; row < grid; row++) {
        for (let col = 0; col < grid; col++) {
          const pxIdx = (row * grid + col) * 4
          const r = data[pxIdx] / 255
          const g = data[pxIdx + 1] / 255
          const b = data[pxIdx + 2] / 255
          const luma = 0.299 * r + 0.587 * g + 0.114 * b

          const u = col / (grid - 1)
          const v = row / (grid - 1)
          const x = (u - 0.5) * 3.15
          const y = (0.5 - v) * 3.15

          // Soft rounded-corner discard for particle cloud
          const dx = Math.abs(u - 0.5) - 0.455
          const dy = Math.abs(v - 0.5) - 0.455
          const outDist = Math.hypot(Math.max(dx, 0), Math.max(dy, 0))
          if (outDist > 0.045) continue

          positions[ptr * 3] = x
          positions[ptr * 3 + 1] = y
          positions[ptr * 3 + 2] = 0
          colors[ptr * 3] = r
          colors[ptr * 3 + 1] = g
          colors[ptr * 3 + 2] = b
          lumas[ptr] = luma
          seeds[ptr] = ((row * 37 + col * 17) % 100) / 100
          ptr++
        }
      }

      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(0, ptr * 3), 3))
      geo.setAttribute('aColor', new THREE.BufferAttribute(colors.slice(0, ptr * 3), 3))
      geo.setAttribute('aLuma', new THREE.BufferAttribute(lumas.slice(0, ptr), 1))
      geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds.slice(0, ptr), 1))

      setAssets({ texture, particleGeo: geo })
    }

    return () => {
      active = false
    }
  }, [imageUrl])

  useEffect(() => {
    return () => {
      assets?.texture?.dispose()
      assets?.particleGeo?.dispose()
    }
  }, [assets])

  const reliefUniforms = useMemo(
    () => ({
      uTexture: { value: assets?.texture ?? null },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uPulseStart: { value: -10 },
      uMode: { value: 0 },
    }),
    [assets]
  )

  const particleUniforms = useMemo(
    () => ({
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uTime: { value: 0 },
      uPulseStart: { value: -10 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
    }),
    [gl]
  )

  const smoothPointer = useRef(new THREE.Vector2(0.5, 0.5))
  const smoothHover = useRef(0)

  useFrame((state) => {
    const t = state.clock.elapsedTime

    smoothPointer.current.lerp(pointerUvRef.current, 0.1)
    smoothHover.current = THREE.MathUtils.lerp(smoothHover.current, hoverRef.current, 0.08)

    if (pulseRef.current.pending) {
      pulseRef.current.startTime = t
      pulseRef.current.pending = false
    }

    if (groupRef.current) {
      const idleY = Math.sin(t * 0.55) * 0.11
      const idleX = Math.cos(t * 0.42) * 0.045
      const tiltY = idleY + (smoothPointer.current.x - 0.5) * 0.3 * smoothHover.current
      const tiltX = idleX + (0.5 - smoothPointer.current.y) * 0.22 * smoothHover.current
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, tiltY, 0.08)
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, tiltX, 0.08)
    }

    if (reliefMatRef.current && assets?.texture) {
      reliefMatRef.current.uniforms.uTexture.value = assets.texture
      reliefMatRef.current.uniforms.uPointer.value.copy(smoothPointer.current)
      reliefMatRef.current.uniforms.uHover.value = smoothHover.current
      reliefMatRef.current.uniforms.uTime.value = t
      reliefMatRef.current.uniforms.uPulseStart.value = pulseRef.current.startTime
      reliefMatRef.current.uniforms.uMode.value = mode === 'mono' ? 1.0 : 0.0
    }

    if (particleMatRef.current) {
      particleMatRef.current.uniforms.uPointer.value.copy(smoothPointer.current)
      particleMatRef.current.uniforms.uHover.value = smoothHover.current
      particleMatRef.current.uniforms.uTime.value = t
      particleMatRef.current.uniforms.uPulseStart.value = pulseRef.current.startTime
    }
  })

  if (!assets) return null

  return (
    <group ref={groupRef}>
      {/* Recessed physical backing plate for parallax depth */}
      <mesh position={[0, 0, -0.18]}>
        <planeGeometry args={[3.22, 3.22]} />
        <meshBasicMaterial color="#0d0e13" transparent opacity={0.82} />
      </mesh>

      {mode === 'particles' ? (
        <points geometry={assets.particleGeo}>
          <shaderMaterial
            ref={particleMatRef}
            vertexShader={PARTICLE_VERTEX}
            fragmentShader={PARTICLE_FRAGMENT}
            uniforms={particleUniforms}
            transparent
            depthWrite={false}
          />
        </points>
      ) : (
        <mesh>
          <planeGeometry args={[3.15, 3.15, 136, 136]} />
          <shaderMaterial
            ref={reliefMatRef}
            vertexShader={RELIEF_VERTEX}
            fragmentShader={RELIEF_FRAGMENT}
            uniforms={reliefUniforms}
            transparent
            toneMapped={false}
          />
        </mesh>
      )}

      <CornerBrackets />
    </group>
  )
}

function PortraitFallback({ imageUrl }) {
  return (
    <div className="portrait-fallback">
      <img src={imageUrl} alt="Eshanth Donikena" />
    </div>
  )
}

export default function Portrait3D({ imageUrl }) {
  const [mode, setMode] = useState('particles')
  const pointerUvRef = useRef(new THREE.Vector2(0.5, 0.5))
  const hoverRef = useRef(0)
  const pulseRef = useRef({ pending: false, startTime: -10 })

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const u = THREE.MathUtils.clamp((e.clientX - rect.left) / rect.width, 0, 1)
    const v = THREE.MathUtils.clamp(1 - (e.clientY - rect.top) / rect.height, 0, 1)
    pointerUvRef.current.set(u, v)
    hoverRef.current = 1
  }

  const handlePointerLeave = () => {
    hoverRef.current = 0
  }

  const handleClick = () => {
    pulseRef.current.pending = true
  }

  return (
    <div className="portrait-stage">
      <div
        className="portrait-canvas-wrap"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        role="img"
        aria-label="Interactive 3D portrait of Eshanth Donikena — move cursor, drag to tilt, or click to pulse"
      >
        <WebGLErrorBoundary fallback={<PortraitFallback imageUrl={imageUrl} />}>
          <Suspense fallback={<PortraitFallback imageUrl={imageUrl} />}>
            <Canvas
              camera={{ position: [0, 0, 4.45], fov: 44 }}
              dpr={[1, 2]}
              gl={{ antialias: true, alpha: true }}
            >
              <PortraitStage
                imageUrl={imageUrl}
                mode={mode}
                pointerUvRef={pointerUvRef}
                hoverRef={hoverRef}
                pulseRef={pulseRef}
              />
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.07}
                rotateSpeed={0.5}
                minAzimuthAngle={-0.55}
                maxAzimuthAngle={0.55}
                minPolarAngle={Math.PI / 2 - 0.42}
                maxPolarAngle={Math.PI / 2 + 0.42}
              />
            </Canvas>
          </Suspense>
        </WebGLErrorBoundary>
      </div>

      <div className="portrait-hud">
        <div className="portrait-modes" role="group" aria-label="3D portrait mode">
          {PORTRAIT_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              className={mode === m.id ? 'portrait-mode-btn active' : 'portrait-mode-btn'}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className="portrait-hint">MOVE · DRAG · CLICK</span>
      </div>
    </div>
  )
}
