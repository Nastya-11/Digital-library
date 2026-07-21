import React from 'react';
import { supabase } from '../supabaseClient';

export default function ReviewList({ bookId }) {
  const [reviews, setReviews] = React.useState([]);

  React.useEffect(() => {
    fetchReviews();
  }, [bookId]);

  async function fetchReviews() {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('book_id', bookId)
      .order('created_at', { ascending: false });

    if (error) console.error(error);
    else setReviews(data);
  }

  if (!reviews.length) return <p>Відгуків немає</p>;

  return (
    <div style={{ marginTop: 20 }}>
      {reviews.map(r => (
        <div
          key={r.id}
          style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}
        >
          <strong>{r.title}</strong> ({r.rating}/5)
          <p>{r.body}</p>
        </div>
      ))}
    </div>
  );
}
