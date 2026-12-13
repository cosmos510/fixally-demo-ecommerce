import { useState } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export function ProductCard({ product }: { product: Product }) {
  const [_isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image sans alt */}
      <img src={product.image} alt={product.name} className="product-image" />
      
      <h3>{product.name}</h3>
      <p className="price">{product.price} €</p>
      
      {/* onClick sans handler clavier */}
      <button type="button" className="add-to-cart-btn" onClick={() => alert('Ajouté !')}>
        Ajouter au panier
      </button>
      
      {/* Bouton icône sans nom accessible */}
      <button type="button" className="wishlist-btn" onClick={() => {}}>
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <span style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>
          Ajouter {product.name} à la liste de souhaits
        </span>
      </button>
    </div>
  );
}
