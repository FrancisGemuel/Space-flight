import { useMemo } from "react";
import * as THREE from "three";

export default function Galaxy({ data }) {
    if (!data) return null;

    return (
        <group>
            {/* Nebula Fog Effect (simplified with a large sphere) */}
            <mesh scale={500}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshBasicMaterial color={data.nebulaColor} side={THREE.BackSide} transparent opacity={0.05} />
            </mesh>

            {/* Planets */}
            {data.planets.map((planet, i) => (
                <mesh key={i} position={planet.position}>
                    <sphereGeometry args={[planet.size, 32, 32]} />
                    <meshStandardMaterial color={planet.color} roughness={0.7} metalness={0.2} />
                </mesh>
            ))}

            {/* Asteroids */}
            {data.asteroids.map((asteroid, i) => (
                <mesh key={i} position={asteroid.position} rotation={asteroid.rotation}>
                    <dodecahedronGeometry args={[asteroid.size, 0]} />
                    <meshStandardMaterial color="#888" roughness={0.9} />
                </mesh>
            ))}

            {/* Black Hole */}
            {data.hasBlackHole && (
                <group position={data.blackHolePosition}>
                    <mesh>
                        <sphereGeometry args={[15, 32, 32]} />
                        <meshBasicMaterial color="black" />
                    </mesh>
                    <mesh rotation={[Math.PI / 2, 0, 0]}>
                        <torusGeometry args={[25, 2, 2, 100]} />
                        <meshBasicMaterial color="orange" transparent opacity={0.8} />
                    </mesh>
                </group>
            )}
        </group>
    );
}
