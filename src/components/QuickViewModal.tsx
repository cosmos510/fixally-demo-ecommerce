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

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => {
      previouslyFocused?.focus();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={e => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} className="modal-content">
        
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
    </div>
  );
}
