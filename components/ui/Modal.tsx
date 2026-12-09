"use client";

/**
 * Accessible modal built on the native <dialog> element:
 * showModal() gives us a focus trap, inert background and Escape-to-close for free.
 * Clicking the backdrop also closes it. Focus returns to the opener on close.
 */
import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  className?: string;
};

export default function Modal({ open, onClose, labelledBy, children, className = "" }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && dialog.open) {
      dialog.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(e) => {
        // A click on the <dialog> element itself (not its content) is a backdrop click.
        if (e.target === ref.current) onClose();
      }}
      className={`m-0 max-h-none max-w-none bg-transparent p-0 text-fg backdrop:bg-black/60 ${className}`}
    >
      {open && children}
    </dialog>
  );
}
