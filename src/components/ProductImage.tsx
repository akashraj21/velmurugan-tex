import Image from "next/image";

type ProductImageProps = {
  src: string | null;
  alt: string;
  sizes: string;
  padding?: string;
};

export default function ProductImage({ src, alt, sizes, padding = "p-6" }: ProductImageProps) {
  if (!src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-300">
        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 16l4.5-6 3 4 2.5-3L20 16" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
        </svg>
        <span className="text-xs font-medium text-slate-400">Photo coming soon</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={`object-contain ${padding} transition-transform duration-300 group-hover:scale-105`}
    />
  );
}
