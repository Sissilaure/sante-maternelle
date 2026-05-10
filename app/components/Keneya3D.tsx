'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

interface HealthData {
  tension?: 'normal' | 'high';
  fever?: boolean;
  alert?: boolean;
}

function HumanModel({ data }: { data: HealthData }) {
  const heartRef = useRef<THREE.Mesh>(null);
  const bodyGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (heartRef.current) {
      const pulse = data.tension === 'high' ? 12 : 4;
      const scale = 1 + Math.sin(t * pulse) * 0.15;
      heartRef.current.scale.set(scale, scale, scale);
    }
    if (bodyGroup.current) {
      bodyGroup.current.rotation.y = Math.sin(t * 0.5) * 0.2;
    }
  });

  const alertColor = "#ff2d55";
  const safeColor = "#00ffa3";
  const currentColor = data.alert ? alertColor : safeColor;

  return (
    <group ref={bodyGroup}>
      {/* Tête Stylisée */}
      <mesh position={[0, 1.4, 0]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial 
          color={currentColor} 
          emissive={currentColor} 
          emissiveIntensity={0.5}
          transparent 
          opacity={0.8}
        />
      </mesh>

      {/* Tronc / Torse */}
      <mesh position={[0, 0.5, 0]}>
        <capsuleGeometry args={[0.4, 1, 4, 16]} />
        <meshStandardMaterial 
          color={currentColor} 
          transparent 
          opacity={0.3} 
          wireframe={data.alert}
        />
      </mesh>

      {/* Structure Interne (Colonnes/Squelette Stylisé) */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 1.8, 8]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} />
      </mesh>

      {/* Cœur Médical */}
      <group position={[0.15, 0.7, 0.3]}>
        <Sphere ref={heartRef} args={[0.12, 32, 32]}>
          <MeshDistortMaterial
            color={data.tension === 'high' ? "#ff0000" : "#ff4d4d"}
            speed={5}
            distort={0.3}
            emissive={data.tension === 'high' ? "#ff0000" : "#ff4d4d"}
            emissiveIntensity={data.tension === 'high' ? 10 : 2}
          />
        </Sphere>
        {/* Aura du cœur */}
        <pointLight color={data.tension === 'high' ? "#ff0000" : "#ff4d4d"} intensity={data.tension === 'high' ? 20 : 5} distance={2} />
      </group>

      {/* Bras et Jambes (Stylisés) */}
      {[[-0.5, 1, 0], [0.5, 1, 0], [-0.3, -0.5, 0], [0.3, -0.5, 0]].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color={currentColor} transparent opacity={0.5} />
        </mesh>
      ))}

      {/* Scanner Ring Effect */}
      <Float speed={5} rotationIntensity={2} floatIntensity={2}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.5, 0]}>
          <torusGeometry args={[0.8, 0.01, 16, 100]} />
          <meshStandardMaterial color={currentColor} emissive={currentColor} emissiveIntensity={2} transparent opacity={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

export function Keneya3D({ data = {} }: { data?: HealthData }) {
  return (
    <div className="h-[400px] w-full rounded-[2.5rem] overflow-hidden bg-gradient-to-b from-gray-900 to-emerald-950/20 relative group">
      <div className="absolute top-6 left-6 z-10">
        <div className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500/50 mb-1">Système Biométrique</div>
        <h3 className="text-xl font-black text-white">Jumeau Numérique</h3>
      </div>
      
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} color="#10b981" intensity={1} />
        
        <HumanModel data={data} />
        
        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
        <Environment preset="city" />
      </Canvas>

      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
        <div className="flex gap-2">
          <div className={`h-2 w-2 rounded-full animate-pulse ${data.alert ? 'bg-red-500' : 'bg-emerald-500'}`} />
          <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">
            {data.alert ? 'Anomalie détectée' : 'Signal Stable'}
          </span>
        </div>
        <button className="text-[10px] font-black uppercase tracking-widest text-emerald-400 border border-emerald-400/30 px-3 py-1 rounded-full hover:bg-emerald-400/10 transition-all">
          Analyse Scanner
        </button>
      </div>
    </div>
  );
}
