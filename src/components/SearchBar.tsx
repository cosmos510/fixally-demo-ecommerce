import { useState } from 'react';

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="search-container">
      {/* Bouton sans nom accessible */}
      <button onClick={() => setIsOpen(true)} aria-label="Ouvrir la recherche">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5z"/>
        </svg>
      </button>

      {isOpen && (
        <Modal>
          {/* autoFocus multiple */}
          <input 
            type="search" 
            placeholder="Rechercher un produit..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          <button autoFocus onClick={() => setIsOpen(false)}>
            Rechercher
          </button>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children }: { children: React.ReactNode }) {
  return (
    <div className="search-modal">
      {children}
    </div>
  );
}
