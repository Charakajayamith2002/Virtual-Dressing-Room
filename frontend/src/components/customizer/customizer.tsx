import { Suspense, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Gym from "../../components/FemaleGym";
import TommyJacket from "../../components/TommyJacket";
import Jacket from "../../components/Adidas1";
import ColorPicker from "../../components/ColorPicker";
import Loader from "../../components/Loader";
import ModelPicker from "../../components/ModelPicker";
import { proxy } from "valtio";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, ContactShadows } from "@react-three/drei";
import { pdf } from "@react-pdf/renderer";
import ModelPDF from "./ModelPDF";
import '../../index.scss';
import Header from "../SiteHeader/header";

// State management
const JacketState: any = proxy({
  current: null,
  colors: { design1: "#ffffff", design2: "#ffffff", design3: "#ffffff" },
});

const TommyJacketState: any = proxy({
  current: null,
  colors: { Stripe1: "#ffffff", Stripe2: "#ffffff" },
});

const GymState: any = proxy({
  current: null,
  colors: { Stripe: "#ffffff", Design: "#ffffff" },
});

const Customizer = () => {
  const [selectedModel, setSelectedModel] = useState("Jacket");
  const controls: any = useRef();
  const navigate = useNavigate(); // Hook for navigation

  // Update state functions
  const updateJacketCurrent = (value: any) => {
    JacketState.current = value;
  };

  const updateJacketColor = (pro: any, value: any) => {
    JacketState.colors[pro] = value;
  };

  const updateTommyJacketCurrent = (value: any) => {
    TommyJacketState.current = value;
  };

  const updateTommyJacketColor = (pro: any, value: any) => {
    TommyJacketState.colors[pro] = value;
  };

  const updateGymCurrent = (value: any) => {
    GymState.current = value;
  };

  const updateGymColor = (pro: any, value: any) => {
    GymState.colors[pro] = value;
  };

  const renderSelectedModel = () => {
    switch (selectedModel) {
      case "Gym":
        return (
          <Gym
            castShadow
            colors={GymState.colors}
            updateCurrent={updateGymCurrent}
          />
        );
      case "TommyJacket":
        return (
          <TommyJacket
            castShadow
            colors={TommyJacketState.colors}
            updateCurrent={updateTommyJacketCurrent}
          />
        );
      case "Jacket":
        return (
          <Jacket
            castShadow
            colors={JacketState.colors}
            updateCurrent={updateJacketCurrent}
          />
        );
      default:
        return null;
    }
  };

  const renderSelectedColorPicker = () => {
    switch (selectedModel) {
      case "Gym":
        return (
          <ColorPicker state={GymState} updateColor={updateGymColor} />
        );
      case "TommyJacket":
        return (
          <ColorPicker state={TommyJacketState} updateColor={updateTommyJacketColor} />
        );
      case "Jacket":
        return (
          <ColorPicker state={JacketState} updateColor={updateJacketColor} />
        );
      default:
        return null;
    }
  };

  const updateSelectedModel = (selectedModel: any) => {
    if (controls.current) {
      controls.current.reset();
    }
    setSelectedModel(selectedModel);
  };

  const handlePDFDownload = async () => {
    // Generate the PDF
    const pdfDoc = (
      <ModelPDF modelState={
        selectedModel === 'Gym'
          ? GymState
          : selectedModel === 'TommyJacket'
          ? TommyJacketState
          : JacketState
      } modelName={selectedModel} />
    );

    try {
      const pdfBlob = await pdf(pdfDoc).toBlob();
      
      // Check if PDF blob is available
      if (pdfBlob) {
        // Create a URL for the PDF blob
        const url = URL.createObjectURL(pdfBlob);
        // Create an anchor element and trigger the download
        const a = document.createElement('a');
        a.href = url;
        a.download = `ModelDetails-${selectedModel}.pdf`;
        a.click();
        // Clean up the URL object
        URL.revokeObjectURL(url);
      }

      // Navigate after download initiation
      navigate("/order");
    } catch (error) {
      console.error("Error generating or downloading PDF:", error);
    }
  };

  return (
    <>
      <Header />
      <ModelPicker updateSelectedModel={updateSelectedModel} />
      {renderSelectedColorPicker()}
      <Canvas shadows camera={{ position: [1, 0, 2] }}>
        <color attach="background" args={['#f5f4f0']} />
        <hemisphereLight intensity={0.8} color="#ffffff" />
        <ContactShadows
          resolution={2048}
          frames={2}
          position={[0, -1, 0]}
          scale={20}
          blur={1}
          opacity={0.75}
          far={25}
        />
        <mesh
          scale={5}
          position={[2, -1, -2]}
          rotation={[-Math.PI / 3, 0, Math.PI / 4]}
        >
          <ringGeometry args={[1, 1.2, 6, 1]} />
          <meshStandardMaterial color="lightcoral" roughness={0.5} />
        </mesh>
        <mesh
          scale={3}
          position={[-2, -1, -0.5]}
          rotation={[-Math.PI / 4, 0, Math.PI / 6]}
        >
          <ringGeometry args={[1.1, 1.3, 5, 1]} />
          <meshStandardMaterial color="lightseagreen" roughness={0.4} />
        </mesh>
        <ambientLight />
        <spotLight
          intensity={0.5}
          penumbra={1}
          position={[7, 15, 10]}
          castShadow
        />
        <mesh
          receiveShadow
          rotation={[-Math.PI / 2, 0, 1.1]}
          position={[0, -1, 0]}
        >
          <planeGeometry args={[100, 100]} />
          <shadowMaterial opacity={0.3} />
        </mesh>
        <Suspense fallback={<Loader />}>
          <Float
            speed={1}
            rotationIntensity={1.5}
            floatIntensity={1}
            floatingRange={[0, 0.3]}
          >
            {renderSelectedModel()}
          </Float>
        </Suspense>
        <OrbitControls ref={controls} maxDistance={5} minDistance={1.5} />
      </Canvas>
      <div style={{ position: 'fixed', bottom: 20, right: 20 }}>
        <button
          onClick={handlePDFDownload}
          style={{ padding: '10px 20px', fontSize: '16px' }}
        >
       Place Order 
        </button>
      </div>
    </>
  );
};

export default Customizer;
