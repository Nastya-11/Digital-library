import React from 'react';
import { supabase } from '../supabaseClient';
import BookshelfItem from '../components/BookshelfItem';

export default function Profile({ user }){
  const [shelf,setShelf]=React.useState([]);

  React.useEffect(()=>{ if(user) fetchShelf(); },[user]);

  async function fetchShelf(){
    const { data, error } = await supabase
      .from('bookshelves')
      .select('*, books(*, authors(*))')
      .eq('user_id', user.id)
      .order('created_at',{ascending:false});
    if(error) console.error(error);
    else setShelf(data);
  }

  return (
    <div style={{padding:20}}>
      <h2>Мій профіль</h2>
      <p>{user.email}</p>
      <h3>Моя книжкова полиця</h3>
      <div style={{display:'grid',gap:12}}>
        {shelf.map(item => <BookshelfItem key={item.id} item={item} onUpdated={fetchShelf} />)}
      </div>
    </div>
  );
}
