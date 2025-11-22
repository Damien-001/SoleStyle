import React, { useEffect } from 'react';
import { CheckCircle, Info, X } from 'lucide-react';
import { ToastMessage } from '../types';

interface ToastProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

const ToastContainer: React.FC<ToastProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} removeToast={removeToast} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; removeToast: (id: string) => void }> = ({ toast, removeToast }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      removeToast(toast.id);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, removeToast]);

  return (
    <div className="pointer-events-auto flex items-center w-full max-w-xs p-4 mb-2 text-white bg-surfaceHighlight/90 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl animate-slide-up">
      <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-lg">
        {toast.type === 'success' ? (
          <CheckCircle className="text-green-400" size={20} />
        ) : (
          <Info className="text-blue-400" size={20} />
        )}
      </div>
      <div className="ml-3 text-sm font-medium">{toast.message}</div>
      <button 
        onClick={() => removeToast(toast.id)}
        type="button" 
        className="ml-auto -mx-1.5 -my-1.5 bg-transparent text-gray-400 hover:text-white rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 inline-flex h-8 w-8"
      >
        <span className="sr-only">Close</span>
        <X size={16} />
      </button>
    </div>
  );
};

export default ToastContainer;