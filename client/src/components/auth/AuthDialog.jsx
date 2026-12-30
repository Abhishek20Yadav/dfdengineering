import { useEffect, useRef, useState } from 'react';
import { request, finishSignIn } from '../../services/api.js';

export default function AuthDialog() {
  const ref = useRef(null);
  const [register, setRegister] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const open = () => { setError(''); ref.current.showModal(); };
    window.addEventListener('open-auth', open);
    return () => window.removeEventListener('open-auth', open);
  }, []);

  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    try {
      const data = await request(`/api/auth/${register ? 'register' : 'login'}`, 'POST', body);
      e.target.reset();
      finishSignIn(data);
      ref.current.close();
    } catch (err) { setError(err.message); }
  }

  return (
    <dialog ref={ref} onClose={() => finishSignIn(null)}>
      <form onSubmit={submit}>
        <h2>{register ? 'Create account' : 'Sign in'}</h2>
        {register && <label>Name<input name="name" required maxLength={60} /></label>}
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" required minLength={8} /></label>
        {error && <p role="alert">{error}</p>}
        <div className="actions">
          <button type="button" className="secondary" onClick={() => ref.current.close()}>Cancel</button>
          <button type="button" className="secondary" onClick={() => setRegister(!register)}>
            {register ? 'I have an account' : 'Create account'}
          </button>
          <button className="primary">{register ? 'Register' : 'Sign in'}</button>
        </div>
      </form>
    </dialog>
  );
}
