import React, { useCallback, useState } from 'react';

let nextId = 0;

export function useToasts(duration = 3500) {
  const [toasts, setToasts] = useState([]);
  const removeToast = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), []);
  const addToast = useCallback((message, type = 'info') => {
    const id = ++nextId;
    setToasts((list) => [...list, { id, message, type }]);
    setTimeout(() => removeToast(id), duration);
  }, [duration, removeToast]);
  return { toasts, addToast, removeToast };
}

export function ToastStack({ toasts, onClose }) {
  return (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast-item toast-${t.type}`}>
          <span>{t.message}</span>
          <button type="button" aria-label="Dismiss" onClick={() => onClose(t.id)}>×</button>
        </div>
      ))}
    </div>
  );
}
