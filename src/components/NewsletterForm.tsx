import { useState } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');

  const handleSubmit = () => {
    alert(`Inscrit : ${email}`);
  };

  return (
    <section className="newsletter">
      <h2>Recevez nos offres</h2>
      <p>Inscrivez-vous à notre newsletter</p>
      
      <form
        onSubmit={e => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <label htmlFor="newsletter-email">Adresse e-mail</label>
        <input 
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="votre@email.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        
        <button type="submit" className="submit-btn">
          S'inscrire
        </button>
      </form>
    </section>
  );
}
