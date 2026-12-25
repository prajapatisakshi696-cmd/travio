import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  className?: string;
  tone?: "dark" | "light";
  markSize?: number;
};

export default function BrandLogo({ className = "", tone = "dark", markSize = 38 }: BrandLogoProps) {
  return (
    <Link href="/landing" aria-label="Travio home" className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image src="/travio-mark.svg" alt="" width={markSize} height={markSize} priority />
      <span className={tone === "light" ? "text-white" : "text-[#173F4B]"}>
        Travio<span className="text-[#35C2C0]">.</span>
      </span>
    </Link>
  );
}
