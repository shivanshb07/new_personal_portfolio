import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /** Shown until a picture is added in the content file. */
  placeholder: string;
  /** How wide the picture appears, so phones download a smaller file. */
  sizes: string;
  className?: string;
  preload?: boolean;
};

export function Picture({ src, alt, placeholder, sizes, className = "", preload }: Props) {
  return (
    <div className={`picture relative flex items-center justify-center overflow-hidden text-[13px] text-mut ${className}`}>
      {src ? <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" /> : placeholder}
    </div>
  );
}
