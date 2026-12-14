import { TriangleAlert } from 'lucide-react';
import { useRef } from 'react';
import Modal from './Modal';
import Spinner from './Spinner';

/** Xavfli harakatdan (o'chirish) oldin tasdiqlash oynasi */
export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = 'Oʻchirish',
  loading = false,
  children,
}) {
  const cancelRef = useRef(null);

  return (
    <Modal open={open} onClose={loading ? () => {} : onClose} title={title} size="sm" initialFocusRef={cancelRef}>
      <div className="flex gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-warning/15 text-warning-fg">
          <TriangleAlert className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="text-sm text-muted">
          <p>{description}</p>
          {children}
        </div>
      </div>
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button ref={cancelRef} type="button" onClick={onClose} className="btn-ghost" disabled={loading}>
          Bekor qilish
        </button>
        <button type="button" onClick={onConfirm} className="btn-danger" disabled={loading}>
          {loading && <Spinner />}
          {confirmText}
        </button>
      </div>
    </Modal>
  );
}
