import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { animate } from "motion";
import "./Dialog.css";
export function Dialog({
  title,
  onClose,
  children,
  className = "",
  labelledBy,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const dismiss = useRef(() => close.current());
  useEffect(() => {
    const previous = document.activeElement as HTMLElement;
    const source = previous?.getBoundingClientRect();
    const dialog = ref.current!;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    const dest = dialog.getBoundingClientRect();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dx = source
      ? source.x + source.width / 2 - dest.x - dest.width / 2
      : 0;
    const dy = source
      ? source.y + source.height / 2 - dest.y - dest.height / 2
      : 20;
    const scale = className.includes("terminal")
      ? 0.88
      : Math.min(
          0.9,
          Math.max(0.5, (source?.width ?? dest.width) / dest.width),
        );
    let controls: ReturnType<typeof animate> | undefined;
    let closing = false;
    if (!reduced)
      controls = animate(
        dialog,
        {
          opacity: [0, 1],
          x: [dx * 0.2, 0],
          y: [dy * 0.2, 0],
          scale: [scale, 1],
        },
        { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      );
    dismiss.current = () => {
      if (closing) return;
      closing = true;
      if (reduced) {
        close.current();
        return;
      }
      controls?.stop();
      controls = animate(
        dialog,
        { opacity: 0, y: dy * 0.15, scale: 0.94 },
        { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      );
      controls.then(() => close.current());
    };
    return () => {
      controls?.stop();
      dialog.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [className]);
  return createPortal(
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={labelledBy ? undefined : title}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        dismiss.current();
      }}
      onClick={(e) => {
        if (e.target === ref.current) {
          const r = ref.current!.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            dismiss.current();
        }
      }}
    >
      <div className="dialog-title">
        <span>{title}</span>
        <button
          autoFocus
          onClick={() => dismiss.current()}
          aria-label="Close dialog"
        >
          ×
        </button>
      </div>
      {children}
    </dialog>,
    document.body,
  );
}
