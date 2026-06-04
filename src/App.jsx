import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useRef, useState, useEffect } from "react";
import Galaxy from "./components/Galaxy";
import Spaceship from "./components/Spaceship";
import FollowCamera from "./components/FollowCamera";
import HyperSpace from "./components/HyperSpace";
import { generateGalaxy } from "./utils/galaxyGenerator";

export default function App() {
  const shipRef = useRef();
  const [galaxyData, setGalaxyData] = useState(generateGalaxy());
  const [isHyperSpace, setIsHyperSpace] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [jumpStatus, setJumpStatus] = useState('idle'); // idle, counting, active

  const triggerHyperSpace = () => {
    let count = 5;
    setJumpStatus('counting');
    setCountdown(count);
    
    const interval = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdown(count);
      } else {
        clearInterval(interval);
        setCountdown(null);
        startJump();
      }
    }, 1000);
  };

  const startJump = () => {
    setJumpStatus('active');
    setIsHyperSpace(true);
    
    // Teleport ship to start of tunnel (slightly behind center)
    if (shipRef.current) {
      shipRef.current.position.set(0, 0, 50);
      shipRef.current.rotation.set(0, 0, 0);
    }
    
    setTimeout(() => {
      setGalaxyData(generateGalaxy());
    }, 1500);

    setTimeout(() => {
      setIsHyperSpace(false);
      setJumpStatus('idle');
    }, 3000);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === "Space" && jumpStatus === 'idle') {
        triggerHyperSpace();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [jumpStatus]);

  return (
    <>
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        color: 'white',
        fontFamily: 'sans-serif',
        pointerEvents: 'none',
        zIndex: 100,
        margin: 0
      }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>Space Flight</h1>
        <p>WASD: Move & Turn</p>
        <p>Mouse: Aim (Pitch/Yaw)</p>
        <p>SPACE: Hyper Jump</p>
      </div>

      {countdown !== null && (
        <div style={{
          position: 'absolute',
          top: '80px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: 'cyan',
          fontSize: '80px',
          fontWeight: 'bold',
          fontFamily: 'monospace',
          zIndex: 200,
          textShadow: '0 0 20px cyan'
        }}>
          {countdown}
        </div>
      )}

      <Canvas camera={{ position: [0, 5, 15], fov: 70 }} style={{ width: '100vw', height: '100vh', background: "black" }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />

        <Stars
          radius={300}
          depth={100}
          count={10000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        <Galaxy data={galaxyData} />

        <Spaceship ref={shipRef} isLocked={false} isHyperSpace={isHyperSpace} />

        <FollowCamera target={shipRef} isLocked={isHyperSpace} isHyperSnapping={isHyperSpace} />

        {isHyperSpace && <HyperSpace />}
      </Canvas>
    </>
  );
}
