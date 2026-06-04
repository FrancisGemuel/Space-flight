import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function HyperSpace() {
    const tunnelRef = useRef();
    const bgRef = useRef();
    const startTime = useRef(Date.now());

    useFrame((state, delta) => {
        const elapsed = (Date.now() - startTime.current) / 1000;
        
        // Entry effect (0-0.5s): Scale up and fade in
        // Middle (0.5-2.5s): Pulsing
        // Exit effect (2.5-3.0s): Scale down and fade out
        
        let opacity = 0.8;
        let scaleMultiplier = 1;
        let bgOpacity = 0.8;

        if (elapsed < 0.5) {
            // Fade in from 0 to 0.8
            opacity = (elapsed / 0.5) * 0.8;
            scaleMultiplier = elapsed / 0.5;
            bgOpacity = (elapsed / 0.5) * 0.8;
        } else if (elapsed > 2.5) {
            // Fade out from 0.8 to 0
            opacity = Math.max(0, 0.8 - ((elapsed - 2.5) / 0.5) * 0.8);
            scaleMultiplier = Math.max(0, 1 - (elapsed - 2.5) / 0.5);
            bgOpacity = Math.max(0, 0.8 - ((elapsed - 2.5) / 0.5) * 0.8);
        }

        if (tunnelRef.current) {
            // Pulsing effect
            const pulse = 1 + Math.sin(state.clock.elapsedTime * 10) * 0.1;
            tunnelRef.current.scale.set(pulse * scaleMultiplier, pulse * scaleMultiplier, 1);
            tunnelRef.current.material.opacity = opacity;
        }

        if (bgRef.current) {
            bgRef.current.material.opacity = bgOpacity;
        }
    });

    return (
        <group>
            <mesh ref={tunnelRef} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[5, 5, 500, 32, 1, true]} />
                <meshBasicMaterial
                    color="#00ffff"
                    wireframe
                    transparent
                    opacity={0}
                    side={THREE.DoubleSide}
                />
            </mesh>

            {/* Background Fade */}
            <mesh ref={bgRef} scale={1000}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshBasicMaterial color="black" side={THREE.BackSide} transparent opacity={0} />
            </mesh>

            <pointLight intensity={10} color="#00ffff" />
        </group>
    );
}
