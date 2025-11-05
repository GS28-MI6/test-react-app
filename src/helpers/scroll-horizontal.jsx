import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const ScrollHorizontal = ({ children, className }) => {
  useGSAP(() => {
    let Sections = gsap.utils.toArray(".slide"),
      snap;
    const getTotalWidth = () => {
      let width = 0;
      Sections.forEach((el) => (width += el.offsetWidth));
      return width;
    };
    gsap.set(".slider-contenedor", { width: getTotalWidth() });
    const cont = document.querySelector(".slider-contenedor");
    gsap.to(Sections, {
      x: () => -1 * (cont.scrollWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: ".slider-contenedor",
        pin: true,
        start: "top top",
        scrub: 1,
        end: () => "+=" + (cont.scrollWidth - window.innerWidth),
        onUpdate: (self) => {
          console.log(self.progress);
        },
      },
    }); 
    ScrollTrigger.refresh();
  });
  return (
    <div
      className={"slider-contenedor " + className}
      style={{ display: "flex", flexWrap: "nowrap" }}
    >
      {children}
    </div>
  );
};

export default ScrollHorizontal;
