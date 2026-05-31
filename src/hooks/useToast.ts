import { toast } from 'react-toastify';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastOptions {
  position?: 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';
  autoClose?: number | false;
  hideProgressBar?: boolean;
  closeOnClick?: boolean;
  pauseOnHover?: boolean;
  draggable?: boolean;
}

export const useToast = () => {
  const defaultOptions: ToastOptions = {
    position: 'top-right',
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
  };

  const showToast = (message: string, type: ToastType = 'info', options?: ToastOptions) => {
    const finalOptions = { ...defaultOptions, ...options };
    toast[type as ToastType](message, finalOptions as any);
  };

  const success = (message: string, options?: ToastOptions) => {
    showToast(message, 'success', options);
  };

  const error = (message: string, options?: ToastOptions) => {
    showToast(message, 'error', options);
  };

  const warning = (message: string, options?: ToastOptions) => {
    showToast(message, 'warning', options);
  };

  const info = (message: string, options?: ToastOptions) => {
    showToast(message, 'info', options);
  };

  return { success, error, warning, info, showToast };
};
