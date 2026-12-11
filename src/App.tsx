import { ProductCard } from './components/ProductCard';
import { SearchBar } from './components/SearchBar';
import { NewsletterForm } from './components/NewsletterForm';

const products = [
  { id: '1', name: 'T-shirt blanc', price: 29, image: '/tshirt.jpg' },
  { id: '2', name: 'Jean slim', price: 79, image: '/jean.jpg' },
  { id: '3', name: 'Sneakers', price: 99, image: '/sneakers.jpg' },
];

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Demo Shop</h1>
        <SearchBar />
      </header>
      
      <main>
        <section className="products">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </section>
        
        <NewsletterForm />
      </main>
    </div>
  );
}
