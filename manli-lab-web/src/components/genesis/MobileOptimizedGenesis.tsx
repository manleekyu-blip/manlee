"use client";

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// 1. GPU 가속을 위한 커스텀 셰이더 (Gooey & Mitosis 효과) [cite: 98, 99]
const MitosisShader = {
  uniforms: {
    uTime: { value: 0 },
    uResolution: { value: new THREE.Vector2() },
    uColor1: { value: new THREE.Color("#00f2ff") }, // Electric Cyan
    uColor2: { value: new THREE.Color("#00ff88") }, // Bio-Green
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec2 uResolution;
    uniform vec3 uColor1;
    uniform vec3 uColor2;
    varying vec2 vUv;

    // Metaballs 함수: 세포의 유기적인 결합 표현 
    float ball(vec2 p, float r, float offset) {
      return r / length(p - offset * sin(uTime * 0.5));
    }

    void main() {
      vec2 p = vUv - 0.5;
      p.x *= uResolution.x / uResolution.y;

      // 세포 분열 시퀀스 시뮬레이션 [cite: 99, 100]
      float d = ball(p, 0.05, 0.2) + ball(p, 0.05, -0.2);
      float mask = smoothstep(0.4, 0.45, d);

      vec3 color = mix(uColor1, uColor2, vUv.y + sin(uTime));
      gl_FragColor = vec4(color * mask, mask * 0.8);
    }
  `
};

function GenesisShaderMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();
  
  // 모바일 성능 최적화: 매 프레임 계산 최소화
  const uniforms = useMemo(() => ({
    ...MitosisShader.uniforms,
    uResolution: { value: new THREE.Vector2(size.width, size.height) }
  }), [size]);

  useFrame((state) => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial 
        args={[MitosisShader]} 
        uniforms={uniforms} 
        transparent 
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export default function MobileOptimizedGenesis() {
  return (
    <div className="fixed inset-0 bg-[#0b0e14] z-[100] overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute inset-0">
          <Canvas dpr={[1, 2]}> {/* 성능을 위해 dpr 제한 */}
            <GenesisShaderMesh />
          </Canvas>
      </div>
      <div className="z-10 flex flex-col items-center">
        <p className="text-[10px] tracking-[0.5em] text-cyan-500/50 animate-pulse font-mono mb-2">
          OPTIMIZING MOOD... (60FPS READY)
        </p>
      </div>
    </div>
  );
}
