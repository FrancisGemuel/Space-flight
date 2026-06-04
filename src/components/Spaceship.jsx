import { useFrame, useThree } from "@react-three/fiber";
import { useRef, forwardRef } from "react";
import * as THREE from "three";
import { useControls } from "../hooks/useControls";

const Spaceship = forwardRef(({ isHyperSpace }, ref) => {
    const keys = useControls();
    const { mouse } = useThree();

    const velocity = useRef(0);
    const acceleration = 10;
    const friction = 0.95;
    const maxSpeed = 50;

    useFrame((state, delta) => {
        if (!ref.current) return;

        if (isHyperSpace) {
            // In hyperspace: Fly straight at max speed
            velocity.current = maxSpeed * 2; 
            const direction = new THREE.Vector3(0, 0, -1);
            ref.current.position.addScaledVector(direction, velocity.current * delta);
            
            // Lock rotation
            ref.current.rotation.set(0, 0, 0);
            return;
        }

        // Movement logic (regular flight)
        if (keys.current.w) {
            velocity.current = Math.min(velocity.current + acceleration * delta, maxSpeed);
        } else if (keys.current.s) {
            velocity.current = Math.max(velocity.current - acceleration * delta, -maxSpeed / 2);
        } else {
            velocity.current *= friction;
        }

        // Apply velocity in the direction the ship is facing
        const direction = new THREE.Vector3(0, 0, -1);
        direction.applyQuaternion(ref.current.quaternion);
        ref.current.position.addScaledVector(direction, velocity.current * delta);

        // Rotation logic (WASD + Mouse)
        if (keys.current.a) {
            ref.current.rotation.y += delta * 2;
        }
        if (keys.current.d) {
            ref.current.rotation.y -= delta * 2;
        }

        // Mouse rotation (Yaw and Pitch)
        // Non-inverted: Mouse UP (positive y) -> Tilt UP (positive rotation around X)
        const targetRotationX = mouse.y * 0.5;

        // Smoothly lerp rotation
        ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, targetRotationX, 0.1);

        // Mouse yaw control
        ref.current.rotation.y += -mouse.x * delta * 2;
    });

    return (
        <group ref={ref}>
            {/* Ship Body */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <coneGeometry args={[0.5, 2, 8]} />
                <meshStandardMaterial color="cyan" emissive="cyan" emissiveIntensity={0.5} />
            </mesh>

            {/* Ship "Wings" */}
            <mesh position={[0, -0.2, 0.5]} rotation={[Math.PI / 2, 0, 0]}>
                <boxGeometry args={[2, 0.1, 0.5]} />
                <meshStandardMaterial color="gray" />
            </mesh>

            {/* Engine Glow */}
            <pointLight position={[0, 0, 1]} distance={3} intensity={10} color="cyan" />
        </group>
    );
});

export default Spaceship;
