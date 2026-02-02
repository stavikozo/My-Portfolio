"use client";

import * as THREE from "three";
import { Canvas, useFrame, extend, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { OrbitControls } from "@react-three/drei";

type ParticlesProps = {
    imageUrl: string;
    scale?: number;
    hovered?: boolean;
};

function Particles({ imageUrl, scale = 1, hovered = false,}: ParticlesProps)
{
    const points =  useRef<any>(null);
    const [positions, setPositions] = useState([]);
    const [colors, setColors] = useState([]);
    const originalPositions = useRef([]);
    const [hoverPos, setHoverPos] = useState(new THREE.Vector3(-100, -100, 0));
    const [isHovering, setIsHovering] = useState(false);

    useFrame(() => {
        if (points.current) {
            points.current.scale.set(scale, scale, scale);
        }
    });

    // Load image and generate particles
    useEffect(() => {
        const img = new Image();
        img.src = imageUrl;

        img.onload = () => {
            const canvas = document.createElement("canvas");
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0);

            const data = ctx.getImageData(0, 0, img.width, img.height).data;
            const pos = [];
            const cols = [];
            const step = 12;

            for (let y = 0; y < img.height; y += step) {
                for (let x = 0; x < img.width; x += step) {
                    const i = (y * img.width + x) * 4;
                    const r = data[i] / 255;
                    const g = data[i + 1] / 255;
                    const b = data[i + 2] / 255;
                    const a = data[i + 3] / 255;

                    if (a > 0) {
                        pos.push((x - img.width / 2) / 4); // πιο κοντά
                        pos.push(-(y - img.height / 2) / 4);
                        pos.push(Math.random() * 2 - 1); // initial z depth
                        cols.push(r, g, b);
                    }
                }
            }

            setPositions(pos);
            setColors(cols);
            originalPositions.current = [...pos];
        };
    }, [imageUrl]);

  /*    Φορτώνει την εικόνα και δημιουργεί έναν πίνακα θέσεων (x, y, z) για κάθε pixel.
        Δημιουργεί ένα πίνακα χρωμάτων για κάθε σημείο.
        Αποθηκεύει τις αρχικές θέσεις για να μπορούμε να τις χρησιμοποιούμε αργότερα.*/

    const geometry = useMemo(() => {
        const geom = new THREE.BufferGeometry();
        if (positions.length > 0) {
            geom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(positions), 3));
            geom.setAttribute("color", new THREE.BufferAttribute(new Float32Array(colors), 3));
        }
        return geom;
    }, [positions, colors]);

    /*Δημιουργεί BufferGeometry για τα particles.
Αντιστοιχεί τις θέσεις και τα χρώματα στα attributes της γεωμετρίας.
Χρησιμοποιούμε useMemo για να μην ξαναδημιουργείται η γεωμετρία σε κάθε render, παρά μόνο όταν αλλάξουν οι θέσεις ή τα χρώματα.*/

    // Animate particles based on mouse hover, including Z-axis
    useFrame((state, delta) => {
        if (!points.current) return;
        const pos = points.current.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i++) {
            const ix = i * 3;
            const iy = i * 3 + 1;
            const iz = i * 3 + 2;

            if (isHovering) {
                const dx = hoverPos.x - pos[ix];
                const dy = hoverPos.y - pos[iy];
                const dz = hoverPos.z - pos[iz];
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < 12) {
                    const force = (12 - dist) * 0.02;
                    pos[ix] -= dx * force;
                    pos[iy] -= dy * force;
                    pos[iz] -= dz * force;
                }
            } else {
                // Επιστροφή στην αρχική θέση
                pos[ix] += (originalPositions.current[ix] - pos[ix]) * 0.02;
                pos[iy] += (originalPositions.current[iy] - pos[iy]) * 0.02;
                pos[iz] += (originalPositions.current[iz] - pos[iz]) * 0.02;
            }
        }

        points.current.geometry.attributes.position.needsUpdate = true;
    });

    if (positions.length === 0) return null;

    return (
        <points
            ref={points}
            geometry={geometry}
            onPointerMove={(e) => {
                setHoverPos(e.point);
                setIsHovering(true);
            }}
            onPointerOut={() => setIsHovering(false)}

        >
            <pointsMaterial vertexColors="" size={0.1} sizeAttenuation=""/>
        </points>
    );
}

function Controls() {
    return (
        <OrbitControls
            enableZoom={false}
            enableRotate={true}
            enablePan={true}
            enableDamping={true}
            dampingFactor={0.1}
            minDistance={100}
            autoRotate={false}
        />
    );
}

export default function ParticleImage3D({imageUrl}) {
    return (
        <Canvas
            camera={{ position: [0, 0, 200], fov: 50 }}
            style={{ width: "300px", height: "400px"}}
        >
            <ambientLight intensity={0.1} />
            <Particles
                imageUrl={imageUrl}

            />
            <Controls />
        </Canvas>
    );
}
