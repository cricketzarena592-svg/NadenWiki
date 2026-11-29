'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AuthPage() {
  const supabase = createClient();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function signIn(e: React.FormEvent) {
    e.prevent;
  }

  return <main className="page auth-page"><div className="auth-card"><span className="logo large">W</span><h1>Join NadenWiki</h1><p>Enter your email to receive a sign-in link.</p>
    <form onSubmit={signIn}><input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required /><button className="primary-button">Continue with email</button></form>
    {message && <p className="notice">{message}</p>}
  </div></main>;
}
