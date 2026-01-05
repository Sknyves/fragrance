import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, Float, ContactShadows, Sparkles } from '@react-three/drei';

const FloatingObject = () => {
    const meshRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const mouseX = state.mouse.x; // Amplitude max -1 à 1
        const mouseY = state.mouse.y;

        // Rotation fluide
        meshRef.current.rotation.x = (Math.cos(t / 4) / 2) + mouseY * 0.5;
        meshRef.current.rotation.y = (Math.sin(t / 4) / 2) + mouseX * 0.5;

        // Mouvement de position (Parallax) - C'est ce qui donne l'impression de "bouger"
        // On utilise lerp pour la fluidité si possible, mais ici en direct c'est réactif
        meshRef.current.position.x = mouseX * 0.5; // Déplacement horizontal
        meshRef.current.position.y = (Math.sin(t / 1.5) / 10) + mouseY * 0.5; // Déplacement vertical + flottaison
    });

    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <mesh ref={meshRef}>
                <torusKnotGeometry args={[1, 0.35, 128, 32]} />
                <meshStandardMaterial
                    color="#eab308" // Or plus vif
                    roughness={0}
                    metalness={1}
                    envMapIntensity={2}
                />
            </mesh>
        </Float>
    );
};

const Experience = () => {
    return (
        <Canvas
            camera={{ position: [0, 0, 5], fov: 45 }}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
        >
            <color attach="background" args={['#e0e0e0']} />
            <fog attach="fog" args={['#e0e0e0', 5, 15]} />

            <Environment preset="city" />
            <ambientLight intensity={1.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#d4af37" />

            {/* Poussière d'or flottante */}
            <Sparkles
                count={100}
                scale={10}
                size={4}
                speed={0.4}
                opacity={0.5}
                color="#d4af37"
            />

            <FloatingObject />

            <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
    );
};



export default Experience;
