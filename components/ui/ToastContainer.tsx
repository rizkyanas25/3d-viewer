"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, AlertTriangle, Info, X } from "lucide-react";
import { useViewerStore } from "@/store/viewerStore";
import type { Toast, ToastVariant } from "@/store/viewerStore";

const TOAST_DURATION = 4000;

const variantStyles: Record<ToastVariant, string> = {
  success: "border-emerald-400/20 bg-emerald-500/10 text-emerald-100",
  warning: "border-amber-400/20 bg-amber-500/10 text-amber-100",
  info: "border-blue-400/20 bg-blue-500/10 text-blue-100",
};

const variantIcons: Record<ToastVariant, typeof CheckCircle> = {
  success: CheckCircle,
  warning: AlertTriangle,
  info: Info,
};

function ToastItem({ toast }: { toast: Toast }) {
  const removeToast = useViewerStore((state) => state.removeToast);
  const Icon = variantIcons[toast.variant];

  useEffect(() => {
    const timer = setTimeout(() => removeToast(toast.id), TOAST_DURATION);
    return () => clearTimeout(timer);
  }, [toast.id, removeToast]);

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-md ${variantStyles[toast.variant]}`}
      exit={{ opacity: 0, y: -8 }}
      initial={{ opacity: 0, y: -16 }}
      layout
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <p className="flex-1 text-xs font-medium leading-5">{toast.message}</p>
      <button
        className="opacity-50 transition hover:opacity-100"
        onClick={() => removeToast(toast.id)}
        type="button"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </motion.div>
  );
}

export function ToastContainer() {
  const toasts = useViewerStore((state) => state.toasts);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-6 z-50 flex flex-col items-center gap-2 px-6">
      <AnimatePresence initial={false} mode="sync">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  );
}
