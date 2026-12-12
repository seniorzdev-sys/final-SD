import Image from "next/image";

/**
 * Consistent image container: fixed aspect ratio, rounded corners, next/image (lazy by default),
 * a cinematic reveal and optional parallax, both driven by useMotion via data attributes.
 * The glow is hidden by default, including for reduced-motion users.
 */
export default function ImageReveal({ src, alt, ratio = "16 / 10", sizes, priority = false, parallax, className = "", reveal = true, overlay = false }) {
  return (
    <div className={`media ${overlay ? "media-overlay" : ""} ${className}`.trim()} style={{ aspectRatio: ratio }} {...(reveal ? { "data-img-reveal": "" } : {})}>
      <div className="image-reveal-layer">
        <Image src={src} alt={alt} fill sizes={sizes} quality={94} unoptimized={src.startsWith("/images/optimized/")} priority={priority} {...(parallax ? { "data-parallax": String(parallax) } : {})} />
      </div>
      {reveal && <span className="image-reveal-glow" aria-hidden="true" />}
    </div>
  );
}
