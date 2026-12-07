import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdminUser } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const data = await loginAdminUser({ email, password });
      login(data.token, data.user);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1B3B2B] px-4">
      <form onSubmit={handleSubmit} className="max-w-md w-full bg-[#FAF8F4] p-8 space-y-5 shadow-2xl border-t-4 border-[#D99B43]">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C67D3B]">Private Resort Portal</p>
          <h1 className="mt-1 font-serif-editorial text-3xl text-[#1B3B2B]">Rehoboth Owner Login</h1>
        </div>
        {error && <p className="bg-red-50 text-red-700 p-3 text-xs border border-red-200">{error}</p>}
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">Admin Email</label>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border p-2.5 text-sm" />
        </div>
        <div>
          <label className="block text-xs uppercase text-[#525B56] mb-1">Password</label>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border p-2.5 text-sm" />
        </div>
        <button type="submit" className="w-full bg-[#1B3B2B] py-3 text-xs uppercase tracking-widest text-white hover:bg-[#C67D3B] transition">
          Enter Dashboard
        </button>
      </form>
    </div>
  );
}