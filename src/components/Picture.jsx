import { useState } from "react";
import images from "../data/images.json";

// An image that keeps its space and shows a blurred preview until it has loaded.
// Use `priority` only for the picture people see first on the page.
export default function Picture({ src, alt, priority = false, className = "", fallback = null, ...rest }) {
  const [broken, setBroken] = useState(false);
  const { width, height, blur } = images[src] ?? {};
  if (broken) return fallback;
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchpriority={priority ? "high" : undefined}
      decoding="async"
      onError={() => setBroken(true)}
      className={className}
      style={blur && { backgroundImage: `url(${blur})`, backgroundSize: "cover", backgroundPosition: "top" }}
      {...rest}
    />
  );
}
