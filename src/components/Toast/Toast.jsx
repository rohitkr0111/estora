import { CheckCircle, Info, AlertCircle, X } from 'lucide-react';
import './Toast.css';

const icons = {
  success: <CheckCircle size={18} />,
  info: <Info size={18} />,
  error: <AlertCircle size={18} />,
};

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className={`toast toast-${toast.type}`}>
      <span className="toast-icon">{icons[toast.type] || icons.info}</span>
      <span className="toast-message">{toast.message}</span>
      <button className="toast-close" onClick={onClose}>
        <X size={15} />
      </button>
    </div>
  );
}
