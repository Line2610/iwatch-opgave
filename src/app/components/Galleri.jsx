import ThumbComponent from "./ThumbComponent";
import Image from "next/image";
import DotsComponent from "./DotsComponent";

const Galleri = () => {
  return (
    <div className="galleri">
      <Image src="/path/to/image.jpg" alt="Gallery Image" layout="fill" objectFit="cover" />
      <ThumbComponent />
      <DotsComponent />
    </div>
  );
};

export default Galleri;
