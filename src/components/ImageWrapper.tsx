// src/components/ImageWrapper.tsx

interface ImageWrapperProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ImageWrapper({ src, alt, className = "" }: ImageWrapperProps) {
  return (
    <div className={`overflow-hidden rounded-xl shadow-md ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-auto object-cover"
      />
    </div>
  );
}
