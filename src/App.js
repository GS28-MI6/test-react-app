import "./app.css";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEffect, useRef, useState } from "react";
import horizontalLoop from "./helpers/horizontal-loop-draggable";
import maquinaRoja from "./assets/maquinaRoja.png";
import CarouselDraggable from "./componenets/carouselDraggable/CarouselDraggable";
import CanvasComponent from "./componenets/CanvasComponent/CanvasComponent";
import { use } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const maquinas = [
  {
    id: 0,
    name: "1522 DG",
    imagen: maquinaRoja,
    backgroundColor: "#F8474480",
  },
  {
    id: 1,
    name: "523H",
    imagen: maquinaRoja,
    backgroundColor: "#62f84480",
  },
  {
    id: 2,
    name: "3112 RD",
    imagen: maquinaRoja,
    backgroundColor: "#f8bf4480",
  },
  {
    id: 3,
    name: "311",
    imagen: maquinaRoja,
    backgroundColor: "#44d4f880",
  },
  {
    id: 4,
    name: "3016",
    imagen: maquinaRoja,
    backgroundColor: "#F8474480",
  },
  {
    id: 5,
    name: "1522 DG",
    imagen: maquinaRoja,
    backgroundColor: "#62f84480",
  },
  {
    id: 6,
    name: "523H",
    imagen: maquinaRoja,
    backgroundColor: "#f8bf4480",
  },
  {
    id: 7,
    name: "3112 RD",
    imagen: maquinaRoja,
    backgroundColor: "#44d4f880",
  },
  {
    id: 8,
    name: "311",
    imagen: maquinaRoja,
    backgroundColor: "#F8474480",
  },
  {
    id: 9,
    name: "3016",
    imagen: maquinaRoja,
    backgroundColor: "#62f84480",
  },
];

function App() {
  const canvasRef = useRef(null);
  const parentRef = useRef(null);
  const [mouseCoordinates, setMouseCoordinates] = useState({ x: 0, y: 0 });

  const [points, setPoints] = useState([
    { x: 50, y: 50 },
    { x: 150, y: 100 },
    { x: 250, y: 70 },
  ]);

  const addPoint = () => {
    const newX = Math.random() * 500 + 50; // Random X between 50 and 550
    const newY = Math.random() * 300 + 50; // Random Y between 50 and 350
    console.log("X: ", newX, "Y: ", newY);
    setPoints([...points, { x: newX, y: newY }]);
  };

  return (
    <div className="main-container">
      <h1 className="titulo">Soy un contenido</h1>
      <p>
        X:{mouseCoordinates.x} Y:{mouseCoordinates.y}
      </p>
      <button onClick={addPoint}>Add Random Point</button>
      <div className="canvas-container" ref={parentRef}>
        <CanvasComponent
          points={points}
          parentRef={parentRef}
          canvasRef={canvasRef}
          setMouseCoordinates={setMouseCoordinates}
        />
      </div>
    </div>
  );
}

export default App;
