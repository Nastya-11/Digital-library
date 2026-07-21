import React from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=React.useState('');
  const [password,setPassword]=React.useState('');
  const [isRegister,setIsRegister]=React.useState(false);
  const nav = useNavigate();

  async function handleSubmit(e){
    e.preventDefault();
    if(isRegister){
      const { error } = await supabase.auth.signUp({ email, password });
      if(error) return alert(error.message);
      alert('Зареєстровано успішно!');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if(error) return alert(error.message);
      nav('/');
    }
  }

  return (
    <div style={{padding:20}}>
      <h2>{isRegister ? 'Реєстрація' : 'Увійти'}</h2>
      <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:8,maxWidth:320}}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" required/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="пароль" required/>
        <button type="submit">{isRegister ? 'Зареєструватися' : 'Увійти'}</button>
      </form>
      <button onClick={()=>setIsRegister(v=>!v)} style={{marginTop:10}}>
        {isRegister ? 'Маєш акаунт? Увійти' : 'Немає акаунта? Реєстрація'}
      </button>
    </div>
  );
}
