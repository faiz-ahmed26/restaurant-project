import React, { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Center } from '@react-three/drei';
import * as THREE from 'three';

// An interactive floating dish component
const FloatingDish = () => {
  const groupRef = useRef<THREE.Group>(null);
  const plateRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Read mouse state for interactive tilt
  const { pointer } = useThree();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    if (groupRef.current) {
      // Smooth float up and down
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.15;
      
      // Auto-rotation
      groupRef.current.rotation.y = t * 0.15;
      
      // Interactive mouse tilt: tilt the scene slightly based on mouse pointer
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -pointer.y * 0.4, 0.05);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, pointer.x * 0.4, 0.05);
    }

    if (plateRef.current) {
      // Plate spin
      plateRef.current.rotation.y = t * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Premium Plate/Tray */}
      <mesh
        ref={plateRef}
        castShadow
        receiveShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <cylinderGeometry args={[2.0, 1.8, 0.15, 64]} />
        <meshPhysicalMaterial
          color={hovered ? '#e5c158' : '#1d1914'}
          roughness={0.15}
          metalness={0.8}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transmission={0.2}
          thickness={0.5}
        />
      </mesh>

      {/* Floating gourmet center element (e.g., stylized glass dome or crystal dessert) */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <octahedronGeometry args={[0.7, 1]} />
        <meshPhysicalMaterial
          color="#d4af37"
          roughness={0.05}
          metalness={0.1}
          transmission={0.9}
          thickness={1.5}
          ior={1.5}
        />
      </mesh>

      {/* Stylized floating culinary rings (like molecular gastronomy elements) */}
      <mesh position={[0, 0.4, 0]} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.0, 0.06, 16, 100]} />
        <meshStandardMaterial
          color="#aa853f"
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      <mesh position={[0, 0.4, 0]} rotation={[-Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[1.2, 0.04, 16, 100]} />
        <meshStandardMaterial
          color="#e5c158"
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Culinary detail elements (e.g., small berries / spices) */}
      <mesh position={[0.6, 0.15, 0.6]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#c23b22" roughness={0.1} metalness={0.1} />
      </mesh>

      <mesh position={[-0.8, 0.15, 0.2]}>
        <sphereGeometry args={[0.12, 32, 32]} />
        <meshStandardMaterial color="#4f7942" roughness={0.3} metalness={0.0} />
      </mesh>

      <mesh position={[0.1, 0.15, -0.9]}>
        <sphereGeometry args={[0.1, 32, 32]} />
        <meshStandardMaterial color="#e5a93b" roughness={0.1} metalness={0.5} />
      </mesh>
    </group>
  );
};

// Canvas wrapper to handle fallback and mouse interactivity
export const ThreeDScene: React.FC = () => {
  return (
    <div className="w-full h-[400px] md:h-[550px] relative cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        camera={{ position: [0, 3, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        
        {/* Soft gold key light */}
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        
        {/* Colorful accent lights for premium look */}
        <pointLight position={[-5, 3, -2]} intensity={1.2} color="#aa853f" />
        <pointLight position={[5, -2, 2]} intensity={0.8} color="#d4af37" />
        <spotLight
          position={[0, 10, 0]}
          intensity={1.5}
          angle={Math.PI / 4}
          penumbra={0.5}
          castShadow
        />

        <Center>
          <FloatingDish />
        </Center>

        {/* Ambient star particle field */}
        <Stars radius={100} depth={50} count={250} factor={4} saturation={0.5} fade speed={1.5} />
        
        <OrbitControls
          enableZoom={false}
          maxPolarAngle={Math.PI / 2.1} // Prevent looking under the floor too much
          minPolarAngle={Math.PI / 6}
        />
      </Canvas>
      
      {/* Decorative absolute overlay */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[85%] h-[85%] border border-gold/10 rounded-full animate-[spin_100s_linear_infinite]" />
        <div className="w-[70%] h-[70%] border border-gold/5 border-dashed rounded-full animate-[spin_60s_linear_infinite_reverse]" />
      </div>
    </div>
  );
};
