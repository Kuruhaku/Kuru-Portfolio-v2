import { useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "../../data/project";

interface ProjectCarouselProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectCarousel({
  project,
  onClose,
}: ProjectCarouselProps) {
  const { title, images, href, stack } = project;
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const last = images.length - 1;

  const scrollToSlide = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = Math.min(Math.max(i, 0), last);
    track.scrollTo({ left: next * track.clientWidth });
  };

  const handleKey = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowRight") scrollToSlide(index + 1);
    else if (e.key === "ArrowLeft") scrollToSlide(index - 1);
  };

  return createPortal(
    <dialog
      ref={(el) => {
        if (el && !el.open) el.showModal();
      }}
      aria-label={`${title} gallery`}
      onClose={onClose} // fires for Esc and for .close()
      onKeyDown={handleKey}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto max-h-none w-full max-w-5xl animate-[fade-in_0.2s_ease-out] bg-transparent p-4 font-mono text-xs uppercase text-fg backdrop:bg-bg/95"
    >
      {/* header */}
      <div className="mb-4 flex items-center justify-between">
        <p className="flex items-center gap-3 text-sm">
          <span className="h-3.5 w-4 bg-fg" />
          {title}
        </p>
        <div className="flex items-center gap-6">
          <span aria-live="polite">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(images.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Close gallery"
            onClick={(e) => e.currentTarget.closest("dialog")?.close()}
            className="transition-colors hover:text-accent"
          >
            ✕
          </button>
        </div>
      </div>

      {/* slides: native scroll-snap track */}
      <div className="relative aspect-16/10 bg-fg/5">
        <div
          ref={trackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            setIndex(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="flex size-full snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img.src}
              alt={img.alt}
              width={1280}
              height={800}
              decoding="async"
              draggable={false}
              className="size-full shrink-0 snap-center object-cover"
            />
          ))}
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              disabled={index === 0}
              onClick={() => scrollToSlide(index - 1)}
              className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center bg-bg text-fg transition-colors hover:bg-accent hover:text-bg disabled:opacity-30 disabled:hover:bg-bg disabled:hover:text-fg"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              aria-label="Next image"
              disabled={index === last}
              onClick={() => scrollToSlide(index + 1)}
              className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center bg-bg text-fg transition-colors hover:bg-accent hover:text-bg disabled:opacity-30 disabled:hover:bg-bg disabled:hover:text-fg"
            >
              <ChevronRight size={14} />
            </button>
          </>
        )}
      </div>

      {/* thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              onClick={() => scrollToSlide(i)}
              className={`h-14 w-24 shrink-0 overflow-hidden border transition-opacity ${
                i === index
                  ? "border-fg opacity-100"
                  : "border-transparent opacity-40 hover:opacity-80"
              }`}
            >
              <img
                src={img.thumb}
                alt=""
                width={96}
                height={56}
                decoding="async"
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* footer */}
      <div className="mt-4 flex items-center justify-between">
        <p className="text-fg/60">{stack.join(" // ")}</p>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            Visit project <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </dialog>,
    document.body,
  );
}
