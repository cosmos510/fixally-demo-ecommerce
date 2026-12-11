import { useState } from 'react';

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

  return (
    <div className="modal-backdrop" onClick={onClose}>
      {/* Dialog sans aria-modal */}
      <div role="dialog" className="modal-content" onClick={e => e.stopPropagation()}>
        
        <button className="close-btn" onClick={onClose}>
          <svg viewBox="0 0 24 24">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>

        <img src={product.image} />
        
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p className="price">{product.price} €</p>

        {/* Input sans label + tabindex positif */}
        <div className="quantity-selector">
          <span>Quantité :</span>
          <input 
            type="number" 
            value={quantity} 
            onChange={e => setQuantity(Number(e.target.value))}
            tabindex="5"
            min={1}
          />
        </div>

        <div className="cta-btn" onClick={() => onClose()}>
          Ajouter au panier
        </div>
      </div>
    </div>
  );
}
