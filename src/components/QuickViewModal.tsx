import { useEffect, useRef, useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = `quick-view-title-${product.id}`;
  const quantityId = `quick-view-quantity-${product.id}`;

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    closeButtonRef.current?.focus();
    return () => {
      if (dialog?.open) {
        dialog.close();
      }
      previouslyFocused?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="modal-backdrop"
      aria-labelledby={titleId}
      onCancel={e => {
        e.preventDefault();
        onClose();
      }}
      onKeyDown={e => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          onClose();
        }
      }}
      onClick={e => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-content">
        
        <button type="button" className="close-btn" onClick={onClose} aria-label="Fermer" ref={closeButtonRef}>
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>

        <img src={product.image} alt={product.name} />
        
        <h2 id={titleId}>{product.name}</h2>
        <p>{product.description}</p>
        <p className="price">{product.price} €</p>

        <div className="quantity-selector">
          <label htmlFor={quantityId}>
            Quantité :
            <input 
              id={quantityId}
              type="number" 
              value={quantity} 
              onChange={e => setQuantity(Number(e.target.value))}
              min={1}
            />
          </label>
        </div>

        <button type="button" className="cta-btn" onClick={() => onClose()}>
          Ajouter au panier
        </button>
      </div>
    </dialog>
  );
}
