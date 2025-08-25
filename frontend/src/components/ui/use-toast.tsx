import React, { useState, useCallback, ReactNode } from 'react';

type ToastVariant = 'default' | 'destructive';

interface ToastProps {
  id: string;
  title: string;
  description: string;
  variant?: ToastVariant;
}

interface ToastContextType {
  showToast: (props: { title: string; description: string; variant?: ToastVariant }) => void;
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const showToast = useCallback(({ title, description, variant = 'default' }: { 
    title: string; 
    description: string; 
    variant?: ToastVariant 
  }) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, title, description, variant }]);
    
    // Auto remove toast after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full">
        {toasts.map((toast) => (
          <Toast 
            key={toast.id}
            id={toast.id}
            title={toast.title}
            description={toast.description}
            variant={toast.variant}
            onDismiss={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context.showToast;
}

const Toast: React.FC<{
  id: string;
  title: string;
  description: string;
  variant?: ToastVariant;
  onDismiss: () => void;
}> = ({ id, title, description, variant = 'default', onDismiss }) => {
  React.useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 5000);
    return () => clearTimeout(timer);
  }, [id, onDismiss]);

  return (
    <div 
      className={`p-4 rounded-md shadow-lg ${
        variant === 'destructive' 
          ? 'bg-red-500 text-white' 
          : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 border border-gray-200 dark:border-gray-700'
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm opacity-90">{description}</p>
        </div>
        <button 
          onClick={onDismiss}
          className="opacity-70 hover:opacity-100"
          aria-label="Dismiss toast"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default Toast;
