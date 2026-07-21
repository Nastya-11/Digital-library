import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function NavBar({ user }){
  const nav = useNavigate();
  async function logout(){
    await supabase.auth.signOut();
    nav('/');
  }
  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/">Головна</Link>
        <Link to="/catalog">Каталог</Link>
        {user && <Link to="/profile">Профіль</Link>}
      </div>
      <div className="nav-right">
        {user ? (
          <>
            <span className="user-email">{user.email}</span>
            <button onClick={logout}>Вийти</button>
          </>
        ) : (
          <Link to="/login">Увійти</Link>
        )}
      </div>
    </nav>
  );
}
