import Image from "next/image";

type BrandMarkVariant = "lockup" | "monogram";

const brandAssets = {
  lockup: {
    src: "/le-carnet-lockup.svg",
    width: 397,
    height: 130,
  },
  monogram: {
    src: "/le-carnet-monogram.svg",
    width: 100,
    height: 100,
  },
} satisfies Record<BrandMarkVariant, { src: string; width: number; height: number }>;

export default function BrandMark({
  variant = "lockup",
  className,
}: Readonly<{ variant?: BrandMarkVariant; className?: string }>) {
  const asset = brandAssets[variant];

  return (
    <Image
      src={asset.src}
      alt=""
      aria-hidden="true"
      className={className ?? `brand-image brand-image-${variant}`}
      width={asset.width}
      height={asset.height}
      unoptimized
    />
  );
}
