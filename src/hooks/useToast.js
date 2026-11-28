import { useState, useCallback } from 'react';

let toastTimeout = null;

export function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'info') => {
    if (toastTimeout) clearTimeout(toastTimeout);
    setToast({ message, type });
    toastTimeout = setTimeout(() => setToast(null), 3500);
  }, []);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  return { toast, showToast, hideToast };
}
