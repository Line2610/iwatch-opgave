const ColorDots = ({ currentIndex = 0, onSelect = () => {} }) => {
  const dots = [
    { bg: "bg-gray-800", idx: 0 },
    { bg: "bg-teal-300", idx: 1 },
    { bg: "bg-blue-200", idx: 2 },
  ];

  return (
    <div className="absolute top-1/3 right-6 mr-5 flex -translate-y-1/4 flex-col items-center gap-3">
      {dots.map((d) => (
        <button
          key={d.idx}
          onClick={() => onSelect(d.idx)}
          aria-pressed={d.idx === currentIndex}
          className={`h-5 w-5 rounded-full transition-transform duration-150 focus:outline-none ${d.bg} ${
            d.idx === currentIndex
              ? "scale-110 ring-2 ring-white"
              : "hover:scale-105"
          }`}
        />
      ))}
    </div>
  );
};

export default ColorDots;
