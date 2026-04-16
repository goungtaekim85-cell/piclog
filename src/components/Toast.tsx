"use client";

import { useEffect } from "react";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  onClose: () => void;
}

export default function Toast({ message, type = "success", onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-6 py-4 rounded-full shadow-ambient-md font-semibold text-sm transition-opacity duration-200 ${
        type === "success"
          ? "bg-primary text-on-primary"
          : "bg-error text-on-error"
      }`}
    >
      <span className="material-symbols-outlined text-lg" aria-hidden="true">
        {type === "success" ? "check_circle" : "error"}
      </span>
      {message}
    </div>
  );
}
