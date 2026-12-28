import { useEffect, useId, useRef, useState } from 'react';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const searchInputId = useId();

  return (
    <div className="search-container">
      <button onClick={() => setIsOpen(true)} aria-label="Ouvrir la recherche">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5z"/>
        </svg>
      </button>

      {isOpen && (
        <Modal label="Rechercher un produit" onClose={() => setIsOpen(false)}>
          <label htmlFor={searchInputId}>Rechercher un produit</label>
          <input 
            id={searchInputId}
            type="search" 
            placeholder="Rechercher un produit..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          <button onClick={() => setIsOpen(false)}>
            Rechercher
          </button>
        </Modal>
      )}
    </div>
  );
}

function Modal({
  children,
  label,
  onClose,
}: {
  children: React.ReactNode;
  label: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      if (dialog?.open) {
        dialog.close();
      }
      previouslyFocusedRef.current?.focus();
    };
  }, []);

  return (
    <dialog ref={dialogRef} className="search-modal" aria-label={label} onClose={onClose}>
      {children}
    </dialog>
  );
}
