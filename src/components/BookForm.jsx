import React from 'react';
import { supabase } from '../supabaseClient';

export default function BookForm({ onCreated }){
  const [title,setTitle]=React.useState('');
  const [authorName,setAuthorName]=React.useState('');
  const [description,setDescription]=React.useState('');
  const [totalPages,setTotalPages]=React.useState('');

async function createBook(e){
  e.preventDefault();
  if(!title) return alert('Додайте назву');

  const { data: existingAuthor, error: errorAuthor } = await supabase
    .from('authors')
    .select('*')
    .ilike('name', authorName)
    .limit(1)
    .maybeSingle();

  if(errorAuthor) {
    alert(errorAuthor.message);
    return;
  }

  let authorId;
  if(existingAuthor) {
    authorId = existingAuthor.id;
  } else if(authorName.trim() !== '') {
    const { data: newAuthor, error: insertError } = await supabase
      .from('authors')
      .insert({ name: authorName.trim() })
      .select()
      .single();
    if(insertError){ alert(insertError.message); return; }
    authorId = newAuthor.id;
  } else {
    authorId = null;
  }

  const { data: book, error } = await supabase
    .from('books')
    .insert({
      title,
      description,
      author_id: authorId,
      total_pages: totalPages ? Number(totalPages) : null
    })
    .select()
    .single();

  if(error) return alert(error.message);

  setTitle('');
  setAuthorName('');
  setDescription('');
  setTotalPages('');
  onCreated?.(book);
}


  return (
    <form onSubmit={createBook} className="bookform">
      <h3>Додати книгу</h3>
      <input placeholder="Назва" value={title} onChange={e=>setTitle(e.target.value)} required />
      <input placeholder="Автор" value={authorName} onChange={e=>setAuthorName(e.target.value)} />
      <textarea placeholder="Опис" value={description} onChange={e=>setDescription(e.target.value)} />
      <input placeholder="Кількість сторінок" value={totalPages} onChange={e=>setTotalPages(e.target.value)} type="number" />
      <button type="submit">Створити</button>
    </form>
  );
}
