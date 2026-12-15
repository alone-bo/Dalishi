import Image from "next/image";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
  height?: number;
};

/** Original BaoTian logo extracted from the client's company profile PDF. */
export default function Logo({ variant = "dark", className = "", priority = false, height = 44 }: LogoProps) {
  const src =
    variant === "light"
      ? "/assets/brand/baotian-logo-light.png"
      : "/assets/brand/baotian-logo-transparent.png";
  const width = Math.round((height * 684) / 294);
  return (
    <Image
      src={src}
      alt="BaoTian — Natural Stone (宝田石业)"
      width={width}
      height={height}
      priority={priority}
      className={className}
      style={{ height, width: "auto" }}
    />
  );
}
