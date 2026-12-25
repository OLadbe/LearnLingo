import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';

interface Props {
  title: string;
  text: string;
  wide?: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const Modal = ({ title, text, wide, onClose, children }: Props) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const node = dialog.current;
    const opener = document.activeElement as HTMLElement | null;
    node?.showModal();
    document.body.classList.add('locked');
    return () => {
      node?.close();
      document.body.classList.remove('locked');
      opener?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={wide ? 'modal modal-wide' : 'modal'}
      aria-labelledby={titleId}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-body">
        <button
          type="button"
          className="modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          <Icon name="close" size={28} />
        </button>
        <h2 id={titleId}>{title}</h2>
        <p className="modal-text">{text}</p>
        {children}
      </div>
    </dialog>
  );
};
