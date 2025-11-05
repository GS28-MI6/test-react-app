import React, { useRef, useEffect, useState, useLayoutEffect } from "react";
import { Application, extend } from "@pixi/react";
import { Container, Graphics, Sprite, Assets, TilingSprite } from "pixi.js";
import { Viewport } from "pixi-viewport";
import Mapa from "../../assets/mapa.svg";
import gsap from "gsap";
import { PixiPlugin } from "gsap/PixiPlugin";

// register the plugin
gsap.registerPlugin(PixiPlugin);

extend({ TilingSprite, Assets, Sprite, Container });

const CanvasComponent = ({
  points,
  parentRef,
  canvasRef,
  setMouseCoordinates,
}) => {
  const applicationRef = useRef(null);
  //setMouseCooordinates inside the canvas in relation to the canvas
  const clamp = (value, min, max) => {
    return Math.min(Math.max(value, min), max);
  };
  const loadTexture = async () => {
    const texture = await Assets.load(Mapa);
    const app = canvasRef.current.getApplication();
    console.log(app);
    const sprite = new Sprite({
      texture,
      width: app.screen.width,
      height: app.screen.height,
    });
    sprite.position.set(-500, -250);
    sprite.scale.set(1);
    app.stage.addChild(sprite);
    sprite.eventMode = "static";
    sprite.on("mousemove", (e) => {
      if (
        e.globalX >= 0 &&
        e.globalX <= app.screen.width &&
        e.globalY >= 0 &&
        e.globalY <= app.screen.height
      ) {
        setMouseCoordinates({ x: e.globalX, y: e.globalY });
        console.log(
          "X: ",
          clamp(e.globalX * -4, -250, 0),
          "Y: ",
          clamp(e.globalY * -4, -250, 0)
        );
        gsap.to(sprite.position, {
          x: clamp(e.globalX * -4, -2000, 0),
          y: clamp(e.globalY * -4, -1200, 0),
        });
      }
    });
  };

  useLayoutEffect(() => {
    loadTexture();
  }, []);

  return (
    <Application resizeTo={parentRef} ref={canvasRef}>
      <pixiContainer />
    </Application>
  );
};

export default CanvasComponent;
