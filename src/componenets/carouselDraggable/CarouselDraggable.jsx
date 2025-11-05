import { useRef } from "react";
import "./CarouselDraggable.css";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { horizontalLoop } from "../../helpers/horizontal-loop-draggable";

gsap.registerPlugin(useGSAP);
export const CarouselDraggable = ({
  children,
  className,
  width,
  onThrowComplete,
  loopRef,
}) => {
  const containerRef = useRef();
  useGSAP(
    () => {
      const fullClassnames = ".carousel-animation .contenedor-animation";
      gsap.context(() => {
        const images = gsap.utils.toArray(fullClassnames);
        loopRef.current = horizontalLoop(images, {
          paused: true,
          repeat: true,
          draggable: true,
          snap: 5,
          paddingRight: 16,
          onThrowComplete,
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <>
      <div
        className={
          className ? `carousel-animation ${className}` : "carousel-animation"
        }
        ref={containerRef}
      >
        {children.map((child) => (
          <div
            className="contenedor-animation"
            style={width ? { width } : { width: "100%" }}
          >
            {child}
          </div>
        ))}
      </div>
    </>
  );
};
export default CarouselDraggable;
