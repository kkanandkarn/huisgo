import Image from "next/image";
import { LOGO } from "@/lib/content";

export default function Logo({ height }: { height: number }) {
  const width = Math.round((height * LOGO.width) / LOGO.height);
  return (
    <Image
      src={LOGO.src}
      alt="huisgo"
      width={width}
      height={height}
      loading="eager"
      unoptimized
    />
  );
}
