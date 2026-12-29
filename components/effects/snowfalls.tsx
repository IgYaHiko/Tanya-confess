import type { CSSProperties } from "react";

const Snowfall = () => {
  const snowflakes = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: (i * 137.508) % 100,
    size: 2 + (i % 5),
    duration: 8 + (i % 10),
    delay: -(i % 15),
    opacity: 0.3 + (i % 7) / 10,
  }));

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={
            {
              left: `${flake.left}%`,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
};

export default Snowfall;