import Image from "next/image";

const Thumb = ({ images = [], currentIndex = 0, onSelect = () => {} }) => {
  const bgMap = ["bg-gray-800/40", "bg-teal-300/40", "bg-blue-200/60"];

  return (
    <div className="mt-5 flex flex-row items-center justify-center gap-6 overflow-visible">
      {images.map((img, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          aria-selected={i === currentIndex}
          className="relative focus:outline-none"
        >
          {/* colored box */}
          <div
            className={`relative ${bgMap[i] || "bg-gray-200"} flex h-20 w-28 items-end justify-center overflow-visible rounded-xl transition-shadow duration-150 ${
              i === currentIndex
            }`}
          >
            {/* position image so it sticks out of the top of the box */}
            <div className="relative -top-5">
              <Image src={img} alt={`Thumbnail ${i}`} width={90} height={90} />
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default Thumb;
