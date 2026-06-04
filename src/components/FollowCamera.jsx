import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRef } from "react";

export default function FollowCamera({ target, isLocked, isHyperSnapping }) {
    const offset = new THREE.Vector3(0, 3, 10);
    const currentLookAt = useRef(new THREE.Vector3());

    useFrame((state) => {
        if (!target.current) return;

        // Calculate desired camera position based on ship's position and rotation
        const desiredPosition = offset.clone().applyQuaternion(target.current.quaternion).add(target.current.position);

        if (isHyperSnapping) {
            // Snap camera during hyperspace to avoid "random" movement feel from lerping
            state.camera.position.copy(desiredPosition);
            state.camera.lookAt(target.current.position);
            currentLookAt.current.copy(target.current.position);
        } else if (isLocked) {
            // During countdown: Just keep looking at the ship, but smooth lerping is fine or stay put
            state.camera.position.lerp(desiredPosition, 0.1);
            currentLookAt.current.lerp(target.current.position, 0.1);
            state.camera.lookAt(currentLookAt.current);
        } else {
            // Smoothly interpolate camera position
            state.camera.position.lerp(desiredPosition, 0.1);

            // Smoothly interpolate lookAt point
            currentLookAt.current.lerp(target.current.position, 0.1);
            state.camera.lookAt(currentLookAt.current);
        }
    });

    return null;
}
