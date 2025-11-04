"use client";

import Image from "next/image";
import { useState } from "react";
import Navy from "../../public/navy.png";
import mint from "../../public/mint.png";
import ocean from "../../public/ocean.png";
import HeaderComponent from "./components/HeaderComponent";
import TextComponent from "./components/TextComponent";
import ButtonComponent from "./components/ButtonComponent";
import Thumbnails from "./components/ThumbComponent";
import ColorDots from "./components/DotsComponent";

export default function Home() {
  const images = [Navy, mint, ocean];
  const [current, setCurrent] = useState(0);
  return (
    <>
      <HeaderComponent />
      <div className="grid-container relative grid min-h-screen grid-cols-2 items-start gap-6">
        <div className="relative flex h-full flex-col">
          <TextComponent />

          {/* absolute positioned button: præcis kontrol - kan justeres med bottom-/left- værdier */}
          <div className="absolute top-100 left-22">
            <ButtonComponent />
          </div>
        </div>

        <div className="relative mt-20 mr-15 flex flex-col items-center">
          <Image src={images[current]} alt="Watch" width={450} height={450} />

          {/* thumbnails placed under the main image in the right column */}
          <div className="mt-6">
            <Thumbnails
              images={images}
              currentIndex={current}
              onSelect={setCurrent}
            />
          </div>
        </div>
        <ColorDots currentIndex={current} onSelect={setCurrent} />
      </div>
    </>
  );
}
