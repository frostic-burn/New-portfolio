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

  const fontSize = size === "large" ? "text-[92px]" : "text-[28px]"

  return (
    <h1 className={`${fontSize} font-normal tracking-[-2px] select-none leading-none`}>
      {letters.map((letter, index) => (
        <span
          key={index}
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
