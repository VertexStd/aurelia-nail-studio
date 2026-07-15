"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function Visual({
  src, icon: Icon, label, alt = "", dark = false, className = "", imageClassName = "", priority = false, onClick,
  overlay = true, phase,
}: {
  src?: string; icon?: LucideIcon; label?: string; alt?: string; dark?: boolean;
  className?: string; imageClassName?: string; priority?: boolean; onClick?: () => void;
  overlay?: boolean; phase?: "before" | "after";
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const showImage = Boolean(src) && !error;

  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined}
      className={cn(
        "relative overflow-hidden rounded-lux w-full h-full min-h-[120px]",
        !showImage && (dark ? "bg-gradient-to-br from-[#2b3648] via-primary to-[#3a4a5f]" : "bg-gradient-to-br from-nude via-blush to-[#EDE4D4]"),
        onClick && "cursor-pointer group",
        className
      )}
    >
      {showImage ? (
        <>
          {!loaded && <div className="absolute inset-0 shimmer z-[1]" aria-hidden />}
          <Image
            src={src!}
            alt={alt || label || ""}
            fill
            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
            priority={priority}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
            className={cn(
              "object-cover transition-all duration-700 ease-out group-hover:scale-105",
              phase === "before" && "grayscale-[0.45] saturate-[0.45] brightness-[1.06] contrast-[0.88] scale-[1.04]",
              loaded ? "opacity-100" : "opacity-0",
              imageClassName
            )}
          />
        </>
      ) : Icon ? (
        <div className="absolute inset-0 flex items-center justify-center opacity-45 group-hover:scale-110 transition-transform">
          <Icon size={40} strokeWidth={1.2} className={dark ? "text-gold-soft" : "text-primary"} />
        </div>
      ) : error ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-primary/40">
          <ImageOff size={28} strokeWidth={1.2} />
          {label && <span className="text-[0.65rem] uppercase tracking-widest px-3 text-center">{label}</span>}
        </div>
      ) : null}
      {showImage && phase === "before" && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#e8dfd0]/35 via-transparent to-[#d4c4b0]/25 mix-blend-multiply pointer-events-none z-[2]" />
      )}
      {showImage && overlay && (
        <div className={cn(
          "absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent pointer-events-none",
          phase === "before" ? "opacity-35" : "opacity-70"
        )} />
      )}
      {label && showImage && (
        <span className={cn(
          "absolute left-3 bottom-3 sm:left-5 sm:bottom-4 z-10 font-display italic text-[0.82rem] sm:text-[0.95rem] drop-shadow-md",
          "text-white/95"
        )}>
          {label}
        </span>
      )}
    </div>
  );
}
