// Renders the output of a vite-imagetools `as=picture` import:
// AVIF source with a WebP fallback, lazy-loaded by default.
const Picture = ({ src, alt, sizes, className, eager = false }) => (
  <picture>
    {Object.entries(src.sources).map(([format, srcSet]) => (
      <source key={format} type={`image/${format}`} srcSet={srcSet} sizes={sizes} />
    ))}
    <img
      className={className}
      src={src.img.src}
      width={src.img.w}
      height={src.img.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : undefined}
    />
  </picture>
);

export default Picture;
