"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useGesture } from "@use-gesture/react";
import { useSpring, a } from "@react-spring/three";

export default function BioParticles() {
    const meshRef = useRef<THREE.Points>(null!);
    const { viewport, size } = useThree();

    // Mobile detection logic (simple width check or user agent)
    const isMobile = size.width < 768;
    const count = isMobile ? 4000 : 10000;

    // Shader Uniforms
    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uColor: { value: new THREE.Color("#00ffcc") }, // Cyan/Bio-Green
            uTouch: { value: 0 }, // Interaction intensity
        }),
        []
    );

    // Generate particles
    const particles = useMemo(() => {
        const temp = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = THREE.MathUtils.randFloatSpread(360);
            const phi = THREE.MathUtils.randFloatSpread(360);
            const r = 2 + Math.random() * 0.5; // Radius of the 'cell'

            const x = r * Math.sin(theta) * Math.cos(phi);
            const y = r * Math.sin(theta) * Math.sin(phi);
            const z = r * Math.cos(theta);

            temp[i * 3] = x;
            temp[i * 3 + 1] = y;
            temp[i * 3 + 2] = z;
        }
        return temp;
    }, [count]);

    // Spring for smooth acceleration on swipe
    const [{ velocity }, api] = useSpring(() => ({
        velocity: 1,
        config: { mass: 1, tension: 170, friction: 26 },
    }));

    // Gesture handling
    const bind = useGesture({
        onDrag: ({ offset: [x, y], velocity: [vx, vy] }) => {
            // Increase rotation speed based on swipe velocity
            const speed = Math.max(vx, vy);
            api.start({ velocity: 1 + speed * 5 });
        },
        onHover: ({ hovering }) => {
            // Hover effect only on desktop
            if (!isMobile) {
                api.start({ velocity: hovering ? 2 : 1 });
            }
        }
    });

    // Gyroscope / Mouse Parallax
    const targetRotation = useRef({ x: 0, y: 0 });
    const smoothing = 0.05;

    useEffect(() => {
        const handleOrientation = (event: DeviceOrientationEvent) => {
            const { beta, gamma } = event;
            if (beta !== null && gamma !== null) {
                // Normalize tile: beta [-180, 180], gamma [-90, 90]
                // We want slight movement, so scale down
                targetRotation.current.x = (beta / 180) * 2; // Up/Down tilt
                targetRotation.current.y = (gamma / 90) * 2; // Left/Right tilt
            }
        };

        const handleMouseMove = (event: MouseEvent) => {
            targetRotation.current.x = (event.clientY / window.innerHeight - 0.5) * 2;
            targetRotation.current.y = (event.clientX / window.innerWidth - 0.5) * 2;
        }

        if (isMobile && typeof window !== 'undefined' && window.DeviceOrientationEvent) {
            // Note: iOS 13+ needs permission, handled separately or assumed for now.
            // For non-iOS or older, this works directly.
            window.addEventListener("deviceorientation", handleOrientation);
        } else {
            window.addEventListener("mousemove", handleMouseMove);
        }

        return () => {
            window.removeEventListener("deviceorientation", handleOrientation);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, [isMobile]);

    useFrame((state, delta) => {
        if (meshRef.current) {
            // Continuous rotation + accelerated velocity
            meshRef.current.rotation.y += delta * 0.1 * velocity.get();
            meshRef.current.rotation.x += delta * 0.05 * velocity.get();

            // Parallax Effect (LERP)
            meshRef.current.rotation.x += (targetRotation.current.x * 0.5 - meshRef.current.rotation.x) * smoothing;
            meshRef.current.rotation.y += (targetRotation.current.y * 0.5 - meshRef.current.rotation.y) * smoothing;

            // Update shader time
            if (meshRef.current.material instanceof THREE.ShaderMaterial) {
                meshRef.current.material.uniforms.uTime.value = state.clock.getElapsedTime();
            }
        }

        // Decelerate back to normal speed
        if (velocity.get() > 1.01) {
            api.start({ velocity: 1 }); // React-spring handles the decay naturally
        }
    });

    return (
        <points ref={meshRef} {...(bind() as any)}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[particles, 3]}
                />
            </bufferGeometry>
            <shaderMaterial
                transparent
                depthWrite={false}
                uniforms={uniforms}
                vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec3 pos = position;
            // "Breathing" effect
            pos.x += sin(uTime * 2.0 + position.y) * 0.05;
            pos.y += cos(uTime * 2.0 + position.x) * 0.05;
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = (4.0 / -mvPosition.z) * (isMobile ? 1.5 : 1.0); // Larger dots on mobile? No, shader doesn't know isMobile. Pass uniform if needed.
            // Simplified point size for now:
             gl_PointSize = (4.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
                fragmentShader={`
          uniform float uTime;
          uniform vec3 uColor;
          void main() {
            // Circular particle
            float r = distance(gl_PointCoord, vec2(0.5));
            if (r > 0.5) discard;
            
            // Glow effect
            float glow = 1.0 - (r * 2.0);
            glow = pow(glow, 2.0);
            
            gl_FragColor = vec4(uColor, glow * 0.8);
          }
        `}
            />
        </points>
    );
}
