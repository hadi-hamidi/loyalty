export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 400 600"
      className="w-full h-full"
      style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.3))" }}
    >
      {/* Palm */}
      <ellipse
        cx="200"
        cy="400"
        rx="80"
        ry="120"
        fill="#E8D5C4"
        style={{
          filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.2))",
        }}
      />
      {/* Thumb */}
      <ellipse
        cx="120"
        cy="350"
        rx="35"
        ry="50"
        fill="#E8D5C4"
        transform="rotate(-20 120 350)"
      />
      {/* Index finger */}
      <ellipse
        cx="200"
        cy="250"
        rx="30"
        ry="80"
        fill="#E8D5C4"
      />
      {/* Middle finger */}
      <ellipse
        cx="240"
        cy="240"
        rx="28"
        ry="90"
        fill="#E8D5C4"
      />
      {/* Ring finger */}
      <ellipse
        cx="270"
        cy="250"
        rx="25"
        ry="75"
        fill="#E8D5C4"
      />
      {/* Pinky */}
      <ellipse
        cx="300"
        cy="270"
        rx="20"
        ry="60"
        fill="#E8D5C4"
      />
    </svg>
  );
}


