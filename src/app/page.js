import Image from "next/image";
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
  return (
    <>
      <HeaderComponent />
      <div className="grid-container">
        <TextComponent />

        <ButtonComponent />

        <div className="image-center">
          <Image src={Navy} alt="Navy" width={450} height={450} className="img-fixed" />
        </div>

        <Thumbnails images={images} />
        <ColorDots />
      </div>
    </>
  );
}
