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
      
      <form>
        {/* Input sans label */}
        <input 
          type="email"
          placeholder="votre@email.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        
        {/* onClick sur div sans clavier */}
        <div className="submit-btn" onClick={handleSubmit}>
          S'inscrire
        </div>
      </form>
    </section>
  );
}
