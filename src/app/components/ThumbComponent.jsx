import Image from "next/image";

const Thumb = () => (
  <div className="thumbs">
    <div className="navy">
      <Image src="/navy.png" alt="Navy" width={90} height={90} />
    </div>
    <div className="mint">
      <Image src="/mint.png" alt="Mint" width={90} height={90} />
    </div>
    <div className="ocean">
      <Image src="/ocean.png" alt="Ocean" width={90} height={90} />
    </div>
  </div>
);



export default Thumb;
