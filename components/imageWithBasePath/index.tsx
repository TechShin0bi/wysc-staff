import Image from "next/image";

interface Image {
  className?: string;
  src: string;
  alt?: string;
  height?: number;
  width?: number;
  id?:string;
}

const ImageWithBasePath = ({src , className , alt , height , width , id}: Image) => {
  // Combine the base path and the provided src to create the full image source URL
  // const fullSrc = `${img_path}${props.src}`;
  return (
    <Image
      className={className}
      src={src}
      height={height || 100}
      alt={alt || src}
      width={width || 100}
      id={id}
    />
  );
};

export default ImageWithBasePath;
