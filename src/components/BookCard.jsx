import React from 'react';
import { Link } from 'react-router-dom';

export default function BookCard({ book }){
  return (
    <div className="card">
      <img src={book.cover_url || 'https://via.placeholder.com/200x260'} alt={book.title} className="card-img" />
      <h3 className="card-title">{book.title}</h3>
      <p className="card-author">{book.authors?.[0]?.name}</p>
      <Link to={`/book/${book.id}`}>Деталі</Link>
    </div>
  );
}
