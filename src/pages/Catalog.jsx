import React from 'react';
import { supabase } from '../supabaseClient';
import BookCard from '../components/BookCard';
import BookForm from '../components/BookForm';

export default function Catalog(){
  const [books,setBooks]=React.useState([]);
  const [loading,setLoading]=React.useState(true);

  React.useEffect(()=>{ fetchBooks(); },[]);

  async function fetchBooks(){
    setLoading(true);
    const { data, error } = await supabase.from('books').select('*, authors(*)').order('created_at',{ascending:false});
    if(error) console.error(error);
    else setBooks(data);
    setLoading(false);
  }

  return (
    <div style={{padding:20}}>
      <h2>Каталог книг</h2>
      <div style={{display:'flex',gap:20,alignItems:'flex-start'}}>
        <div style={{flex:1}}>
          {loading ? <div>Завантаження...</div> : (
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))',gap:12}}>
              {books.map(b=> <BookCard key={b.id} book={b} />)}
            </div>
          )}
        </div>
        <div style={{width:320}}>
          <BookForm onCreated={()=>fetchBooks()} />
        </div>
      </div>
    </div>
  );
}
