/**
 * Simulated "autoplay video" frame — uses a high-quality still with
 * an animated steam overlay and ken-burns zoom to mimic cinematic footage.
 * (No external video CDN required.)
 */
import { motion } from "motion/react";

export function SteamyVideo({
  src,
  alt,
  className = "",
  rounded = "rounded-[2rem]",
}: { src: string; alt: string; className?: string; rounded?: string }) {
  return (
    <div className={`relative overflow-hidden ${rounded} shadow-glow ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.05 }}
        animate={{ scale: 1.18 }}
        transition={{ duration: 14, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0">
        <span className="steam" style={{ left: "25%" }} />
        <span className="steam" />
        <span className="steam" />
        <span className="steam" />
      </div>
      {/* Glass play badge */}
      <div className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full glass-dark px-3 py-1.5 text-xs font-medium text-white">
        <span className="grid h-2 w-2 place-items-center">
          <span className="h-2 w-2 animate-ping rounded-full bg-primary" />
          <span className="absolute h-2 w-2 rounded-full bg-primary" />
        </span>
        Live from the kitchen
      </div>
    </div>
  );
}
