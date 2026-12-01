import Image from "next/image";
import { FiLayers } from "react-icons/fi";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  image?: string;
  title: string;
  className?: string;
  priority?: boolean;
}

export function ProjectPreview({
  image,
  title,
  className,
  priority = false,
}: ProjectPreviewProps) {
  const isSvg = image?.toLowerCase().endsWith(".svg");

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-zinc-50 dark:bg-zinc-900/70",
        className
      )}
    >
      {/* Subtle dot-grid backdrop matching minimalist portfolio theme */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:16px_16px] opacity-60 dark:bg-[radial-gradient(#27272a_1px,transparent_1px)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent dark:from-zinc-950/70"
      />

      {image && !isSvg ? (
        <Image
          src={image}
          alt={title}
          fill
          priority={priority}
          sizes="(min-width: 768px) 512px, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white/90 shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 dark:border-zinc-700/80 dark:bg-zinc-900/90">
            {image ? (
              <Image
                src={image}
                alt={title}
                width={36}
                height={36}
                priority={priority}
                className="h-9 w-9 object-contain opacity-80 transition-opacity group-hover:opacity-100 dark:invert"
              />
            ) : (
              <FiLayers className="h-7 w-7 text-zinc-500 dark:text-zinc-400" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
