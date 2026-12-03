function formatImageSrc(src, width) {
  if (!src) return "/demo.png";

  if (src.includes("res.cloudinary.com") && src.includes("/upload/")) {
    const transforms = width ? `f_auto,q_auto,w_${width}` : "f_auto,q_auto";
    return src.replace("/upload/", `/upload/${transforms}/`);
  }

  return src;
}

export default function OptimizedImage({
  src,
  alt = "Hastnirmit handmade jewelry",
  width,
  height,
  className = "",
  fallbackSrc = "/demo.png",
  loading = "lazy",
  ...props
}) {
  const resolvedSrc = formatImageSrc(src, width);

  const handleError = (e) => {
    if (fallbackSrc && e.currentTarget.src !== window.location.origin + fallbackSrc && e.currentTarget.src !== fallbackSrc) {
      e.currentTarget.src = fallbackSrc;
    }
  };

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      onError={handleError}
      className={className}
      {...props}
    />
  );
}