import React, { useState } from 'react';

const CallbackForm = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
       const response = await fetch('/api/send-to-telegram', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, phone }),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage(result.message);
        setName('');
        setPhone('');
      } else {
        setMessage(result.message || 'Ошибка при отправке заявки.');
      }
    } catch (error) {
      setMessage('Произошла техническая ошибка. Попробуйте позже.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto', padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Заказать звонок</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <label htmlFor="name" style={{ display: 'block', marginBottom: '5px',  fontWeight: 'bold' }}>
          Имя:
        </label>
        <input 
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ 
            width: '100%', 
            padding: '10px', 
            border: '1px solid #ddd', 
            borderRadius: '5px',
            fontSize: '16px'
          }}
          placeholder="Введите ваше имя"
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label htmlFor="phone" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
          Телефон:
        </label>
        <input
          type="tel"
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={{ 
            width: '100%', 
            padding: '10px', 
            border: '1px solid #ddd', 
            borderRadius: '5px',
            fontSize: '16px'
          }}
          placeholder="+7 (906) 906-77-00"
        />
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: isLoading ? '#ccc' : '#0070f3',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: isLoading ? 'not-allowed' : 'pointer',
          fontSize: '16px',
          fontWeight: 'bold'
        }}
      >
        {isLoading ? 'Отправка...' : 'Заказать звонок'}
      </button>

      {message && (
        <p style={{ 
          marginTop: '15px', 
          padding: '10px',
          borderRadius: '5px',
          backgroundColor: message.includes('Ошибка') ? '#ffebee' : '#e8f5e8',
          color: message.includes('Ошибка') ? '#c62828' : '#2e7d32',
          textAlign: 'center'
        }}>
          {message}
        </p>
      )}
    </form>
  );
};

export default CallbackForm;