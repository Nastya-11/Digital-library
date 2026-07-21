import React from 'react';
import { supabase } from '../supabaseClient';

export default function ReviewForm({ bookId, user, onAdded }) {
  const [title, setTitle] = React.useState('');
  const [body, setBody] = React.useState('');
  const [rating, setRating] = React.useState(0);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) return alert('Увійдіть щоб додати рецензію');

    const { error } = await supabase.from('reviews').insert({
      book_id: bookId,
      user_id: user.id,
      title,
      body,
      rating
    });

    if (error) return alert(error.message);

    setTitle('');
    setBody('');
    setRating(0);

    onAdded?.();
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      style={{
        marginTop: 20,
        padding: 20,
        border: '1px solid #ccc',
        borderRadius: 8,
        maxWidth: 500,
        backgroundColor: '#f9f9f9'
      }}
    >
      <h4 style={{ marginBottom: 15 }}>Додати відгук</h4>

      <div style={{ marginBottom: 10 }}>
        <label style={{ display: 'block', marginBottom: 5 }}>Заголовок</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '8px 10px',
            borderRadius: 4,
            border: '1px solid #ccc',
            boxSizing: 'border-box'
          }}
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label style={{ display: 'block', marginBottom: 5 }}>Текст відгуку</label>
        <textarea
          value={body}
          onChange={e => setBody(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '8px 10px',
            borderRadius: 4,
            border: '1px solid #ccc',
            boxSizing: 'border-box',
            minHeight: 80,
            resize: 'vertical'
          }}
        />
      </div>

      <div style={{ marginBottom: 15 }}>
        <label style={{ display: 'block', marginBottom: 5 }}>Рейтинг (0-5)</label>
        <input
          type="number"
          min="0"
          max="5"
          value={rating}
          onChange={e => setRating(Number(e.target.value))}
          style={{
            width: 80,
            padding: '6px 8px',
            borderRadius: 4,
            border: '1px solid #ccc'
          }}
        />
      </div>

      <button
        type="submit"
        style={{
          padding: '10px 20px',
          backgroundColor: '#2735ff',
          color: 'white',
          border: 'none',
          borderRadius: 5,
          cursor: 'pointer'
        }}
      >
        Додати
      </button>
    </form>
  );
}
