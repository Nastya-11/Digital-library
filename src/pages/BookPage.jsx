import React from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import ReviewList from '/src/components/ReviewList.jsx';
import ReviewForm from '/src/components/ReviewForm.jsx';

export default function BookPage({ user }) {
  const { id } = useParams();
  const [book, setBook] = React.useState(null);
  const [shelf, setShelf] = React.useState(null);
  const [status, setStatus] = React.useState('хочу прочитати');
  const [currentPage, setCurrentPage] = React.useState(0);

  React.useEffect(() => {
    fetchBook();
    if (user) fetchShelf();
  }, [id, user]);

  // Завантажуємо книгу і підтягуємо автора
  async function fetchBook() {
    const { data: bookData, error } = await supabase
      .from('books')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error(error);
      return;
    }

    let author = null;
    if (bookData?.author_id) {
      const { data: authorData, error: authorError } = await supabase
        .from('authors')
        .select('id, name')
        .eq('id', bookData.author_id)
        .single();

      if (authorError) console.error(authorError);
      else author = authorData;
    }

    setBook({ ...bookData, author });
  }

  // Завантажуємо полицю користувача
  async function fetchShelf() {
    const { data, error } = await supabase
      .from('bookshelves')
      .select('*')
      .eq('book_id', id)
      .eq('user_id', user.id)
      .maybeSingle();

    if (error) console.error(error);
    setShelf(data);

    if (data) {
      setStatus(data.status);
      setCurrentPage(data.current_page || 0);
    }
  }

  async function addToShelf() {
    if (!user) return alert('Увійдіть щоб додати книгу в полицю');
    const { error } = await supabase.from('bookshelves').insert({
      user_id: user.id,
      book_id: id,
      status,
      current_page: currentPage,
    });
    if (error) return alert(error.message);
    alert('Додано в полицю');
    fetchShelf();
  }

  async function updateShelf() {
    const { error } = await supabase
      .from('bookshelves')
      .update({ status, current_page: currentPage })
      .eq('id', shelf.id);
    if (error) return alert(error.message);
    alert('Оновлено');
    fetchShelf();
  }

  if (!book) return <div style={{ padding: 20 }}>Завантаження...</div>;

  return (
    <div style={{ padding: 20 }}>
      <h2>{book.title}</h2>
      <p>
        <strong>Автор:</strong> {book.author?.name || '–'}
      </p>
      <p>{book.description}</p>

      <div style={{ marginTop: 20 }}>
        <label>Статус: </label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option>хочу прочитати</option>
          <option>читаю</option>
          <option>прочитано</option>
        </select>
      </div>

      <div style={{ marginTop: 10 }}>
        <label>Поточна сторінка: </label>
        <input
          type="number"
          value={currentPage}
          onChange={(e) => setCurrentPage(Number(e.target.value))}
        />
      </div>

      <div style={{ marginTop: 12 }}>
        {shelf ? (
          <button onClick={updateShelf}>Оновити полицю</button>
        ) : (
          <button onClick={addToShelf}>Додати в полицю</button>
        )}
      </div>

      <ReviewList bookId={id} />
      {user && <ReviewForm bookId={id} user={user} onAdded={fetchBook} />}
    </div>
  );
}
