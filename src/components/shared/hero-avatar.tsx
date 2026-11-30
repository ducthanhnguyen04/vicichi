"use client";

import { useRef } from "react";
import Image from "next/image";
import Avatar from "@/assets/thah.webp";
import Armorhero from "@/assets/armor.png";

const REVEAL_RADIUS = 110; // px, vùng lộ ảnh khi dùng chuột
const FULL_RADIUS = 1200; // px, đủ lớn để phủ kín ảnh khi chạm (mobile)

// --r là bán kính hiện tại. Mask luôn được áp dụng, chỉ có --r thay đổi.
// Ảnh siêu nhân: hiện trong vòng tròn. Ảnh gốc: khoét ngược đúng vòng tròn đó.
const armorMask = `radial-gradient(circle var(--r, 0px) at var(--x, 50%) var(--y, 50%), #000 55%, transparent 100%)`;
const baseMask = `radial-gradient(circle var(--r, 0px) at var(--x, 50%) var(--y, 50%), transparent 55%, #000 100%)`;

const sizes = "(min-width: 768px) 448px, (min-width: 640px) 288px, 224px";

export function HeroAvatar({ name }: { name: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const expandedRef = useRef(false); // cảm ứng: đang hiện ảnh siêu nhân hay không

  const setVar = (key: string, value: string) =>
    containerRef.current?.style.setProperty(key, value);

  const updatePosition = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setVar("--x", `${e.clientX - rect.left}px`);
    setVar("--y", `${e.clientY - rect.top}px`);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updatePosition(e);
    setVar("--r", `${REVEAL_RADIUS}px`);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    updatePosition(e);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    setVar("--r", "0px");
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "touch") return;
    updatePosition(e); // vòng tròn mở rộng/thu nhỏ từ chỗ ngón tay chạm
    expandedRef.current = !expandedRef.current;
    setVar("--r", expandedRef.current ? `${FULL_RADIUS}px` : "0px");
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerUp={handlePointerUp}
      style={{ transition: "--r 300ms ease" }}
      className="relative aspect-square w-56 sm:w-72 md:w-full md:max-w-md"
    >
      {/* Ảnh gốc: bị khoét ngược theo vòng tròn. --r = 0 thì không khoét gì */}
      <div
        className="absolute inset-0"
        style={{ WebkitMaskImage: baseMask, maskImage: baseMask }}
      >
        <Image
          src={Avatar}
          alt={name}
          fill
          priority
          sizes={sizes}
          className="object-contain object-bottom"
        />
      </div>

      {/* Ảnh siêu nhân: chỉ hiện trong vòng tròn. --r = 0 thì không hiện gì */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ WebkitMaskImage: armorMask, maskImage: armorMask }}
      >
        <Image
          src={Armorhero}
          alt=""
          fill
          priority
          sizes={sizes}
          className="object-contain object-bottom"
        />
      </div>
    </div>
  );
}