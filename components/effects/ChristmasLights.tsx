const colors = [
  "#FFD798",
  "#F8EFE6",
  "#F2A4B5",
  "#F36B80",
];

const ChristmasLights = () => {
  const bulbs = Array.from({ length: 40 }, (_, i) => {
    const x = (i / 39) * 1200;
    const y = 12 + 38 * Math.sin((Math.PI * x) / 200) ** 2;

    return {
      id: i,
      x,
      y,
      color: colors[i % colors.length],
      delay: (i % 7) * 0.4,
      duration: 2 + (i % 4) * 0.5,
    };
  });

  const wire = Array.from({ length: 121 }, (_, i) => {
    const x = i * 10;
    const y = 12 + 38 * Math.sin((Math.PI * x) / 200) ** 2;

    return `${x},${y}`;
  }).join(" ");

  return (
    <div
      className="fixed top-0 left-0 w-full z-20 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 90"
        className="w-full min-w-[700px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Wire */}
        <polyline
          points={wire}
          fill="none"
          stroke="#866755"
          strokeWidth="1.5"
        />

        {/* Light bulbs */}
        {bulbs.map((bulb) => (
          <g
            key={bulb.id}
            transform={`translate(${bulb.x}, ${bulb.y})`}
          >
            {/* Bulb holder */}
            <rect
              x="-3"
              y="0"
              width="6"
              height="5"
              rx="1"
              fill="#947866"
            />

            {/* Glowing bulb */}
            <ellipse
              cx="0"
              cy="11"
              rx="4"
              ry="7"
              fill={bulb.color}
              className="christmas-bulb"
              style={{
                filter: `drop-shadow(0 0 8px ${bulb.color})`,
                animationDelay: `${bulb.delay}s`,
                animationDuration: `${bulb.duration}s`,
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default ChristmasLights;