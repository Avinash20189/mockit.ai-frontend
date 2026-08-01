import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toasts, removeToast }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => {
        let icon = <Info className="w-5 h-5 text-indigo-400" />;
        if (toast.type === 'success') icon = <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
        if (toast.type === 'error') icon = <AlertCircle className="w-5 h-5 text-rose-400" />;

        return (
          <div key={toast.id} className={`toast toast-${toast.type || 'info'}`}>
            {icon}
            <span>{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-auto opacity-60 hover:opacity-100 transition-opacity"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
