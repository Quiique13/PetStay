import { useRef, type ReactNode } from "react";

export function ModalBackdrop({ children, onDismiss, className = "" }: {
  children: ReactNode;
  onDismiss: () => void;
  className?: string;
}) {
  const startedOnBackdrop = useRef(false);

  return (
    <div
      className={`overlay ${className}`}
      onPointerDown={(event) => {
        startedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        const dismiss = startedOnBackdrop.current && event.target === event.currentTarget;
        startedOnBackdrop.current = false;
        if (dismiss) onDismiss();
      }}
    >
      {children}
    </div>
  );
}
