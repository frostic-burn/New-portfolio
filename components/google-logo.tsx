interface GoogleLogoProps {
  size?: "large" | "small"
}

export function GoogleLogo({ size = "large" }: GoogleLogoProps) {
  const letters = [
    { char: "A", color: "#4285f4" },
    { char: "t", color: "#ea4335" },
    { char: "i", color: "#fbbc05" },
    { char: "n", color: "#4285f4" },
    { char: "d", color: "#34a853" },
    { char: "e", color: "#ea4335" },
    { char: "r", color: "#4285f4" },
  ]

  const fontSize = size === "large" ? "clamp(56px, 18vw, 92px)" : "28px"

  return (
    <h1
      className="font-normal tracking-[-2px] select-none leading-none"
      style={{ fontSize }}
    >
      <span className="sr-only">Atinder</span>
      {letters.map((letter, index) => (
        <span
          key={index}
          aria-hidden="true"
          style={{
            color: letter.color,
            fontFamily: "'Times New Roman', Georgia, serif",
            fontWeight: 400,
          }}
        >
          {letter.char}
        </span>
      ))}
    </h1>
  )
}
