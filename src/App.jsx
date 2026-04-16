import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Float, Text, Line } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

// 🌑 DARK THEME COLORS
const PRIMARY = "#0ff";
const BG = "#000000"; // pure black

function Node({ position, index }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ref.current.rotation.y += 0.01;
    ref.current.position.y = position[1] + Math.sin(t + index) * 0.3;
    ref.current.material.emissiveIntensity = 1.5 + Math.sin(t * 3);
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.35, 32, 32]} />
      <meshStandardMaterial color={PRIMARY} emissive={PRIMARY} />
    </mesh>
  );
}

function Network() {
  const nodes = [
    [-2, 0, 0],
    [2, 0, 0],
    [0, 2, 0],
    [0, -2, 0],
    [0, 0, 2],
  ];

  return (
    <>
      {nodes.map((pos, i) => (
        <Node key={i} position={pos} index={i} />
      ))}

      {/* Connections */}
      {nodes.map((pos, i) => (
        <Line key={i} points={[[0, 0, 0], pos]} color={PRIMARY} lineWidth={1} />
      ))}
    </>
  );
}

function ProjectCard({ position, title, link }) {
  return (
    <Float>
      <mesh
        position={position}
        onClick={() => window.open(link, "_blank")}
      >
        <boxGeometry args={[2.2, 1.2, 0.1]} />
        <meshStandardMaterial
          color="#0a0a0a"
          transparent
          opacity={0.7}
          emissive="#111"
        />
      </mesh>

      <Text
        position={[position[0], position[1], position[2] + 0.2]}
        fontSize={0.22}
        color={PRIMARY}
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>
    </Float>
  );
}

function CameraAnimation() {
  useFrame(({ camera, clock }) => {
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.3) * 4;
    camera.position.y = Math.sin(t * 0.2) * 2;
    camera.position.z = 7;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Portfolio() {
  const [account, setAccount] = useState(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(accounts[0]);
    } else {
      alert("Install Metamask!");
    }
  };

  return (
    <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", background: BG, overflow: "hidden" }}>
      <Canvas camera={{ position: [0, 1, 8], fov: 60 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={1.5} />

        {/* 🌫 Deep Fog */}
        <fog attach="fog" args={[BG, 4, 12]} />

        {/* ✨ Subtle Stars */}
        <Stars radius={80} depth={50} count={2000} factor={2} fade />

        <Network />

        {/* Projects */}
        <ProjectCard
          position={[3, 1, 0]}
          title="Voting DApp"
          link="https://github.com/Chintanika06Joshi/votingapp"
        />

        <ProjectCard
          position={[-3, -1, 0]}
          title="NFT Nexus"
          link="https://github.com/Chintanika06Joshi/nft-nexus"
        />

        <Float>
          <Text fontSize={0.6} color={PRIMARY}>
            Web3 Portfolio
          </Text>
        </Float>

        <EffectComposer>
          <Bloom intensity={2} luminanceThreshold={0} />
        </EffectComposer>

        <OrbitControls enableZoom={false} />
        <CameraAnimation />
      </Canvas>

      {/* UI */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: "50%",
          transform: "translateX(-50%)",
          textAlign: "center",
          color: PRIMARY,
        }}
      >
        <h1 style={{ letterSpacing: "2px" }}>Chintanika Joshi </h1>
        <p style={{ color: "#888" }}>Blockchain Developer</p>

        <button
          onClick={connectWallet}
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            background: "#000",
            color: PRIMARY,
            border: `1px solid ${PRIMARY}`,
            boxShadow: `0 0 10px ${PRIMARY}`,
            cursor: "pointer",
          }}
        >
          {account ? account.slice(0, 6) + "..." : "Connect Wallet"}
        </button>
      </div>
    </div>
  );
}
