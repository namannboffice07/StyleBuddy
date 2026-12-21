"use client";

import { useApp } from "@/lib/app-context";
import { CheckCircle2, Info, X, AlertCircle } from "lucide-react";

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full px-4 sm:px-0">
      {toasts.map((toast) => {
        const bg =
          toast.type === "success"
            ? "bg-[#86EFAC]"
            : toast.type === "error"
            ? "bg-[#FF6B6B] text-white"
            : "bg-[#FFE600]";

        return (
          <div
            key={toast.id}
            className={`${bg} border-[2.5px] border-[#0F0F0F] rounded-xl shadow-[4px_4px_0px_#0F0F0F] p-3.5 flex items-start gap-3`}
          >
            <div className="mt-0.5 shrink-0">
              {toast.type === "success" && <CheckCircle2 className="w-5 h-5" />}
              {toast.type === "error" && <AlertCircle className="w-5 h-5" />}
              {toast.type === "info" && <Info className="w-5 h-5" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm leading-tight">{toast.title}</p>
              {toast.description && (
                <p className="text-xs mt-1 opacity-90 truncate">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 hover:opacity-70 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
