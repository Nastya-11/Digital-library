import React from 'react';
import { supabase } from '../supabaseClient';

export default function BookshelfItem({ item, onUpdated }){
  const [rating,setRating]=React.useState(item.rating || 0);

  async function removeItem(){
    if(!confirm('Видалити з полиці?')) return;
    const { error } = await supabase.from('bookshelves').delete().eq('id', item.id);
    if(error) return alert(error.message);
    onUpdated();
  }

  async function saveRating(){
    const { error } = await supabase.from('bookshelves').update({ rating }).eq('id', item.id);
    if(error) return alert(error.message);
    onUpdated();
  }

  return (
    <div className="shelf-item">
      <h4>{item.books.title}</h4>
      <p>Статус: {item.status} | Прогрес: {item.current_page}/{item.books.total_pages || '–'}</p>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <label>Оцінка: </label>
        <input type="number" min="0" max="5" value={rating} onChange={e=>setRating(Number(e.target.value))} />
        <button onClick={saveRating}>Зберегти</button>
      </div>
      <button onClick={removeItem} style={{marginTop:8}}>Видалити</button>
    </div>
  );
}
