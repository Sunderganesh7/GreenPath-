import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const res = await login({
        email,
        password,
        remember_me: false,
      });

      if (res.success) {
        navigate('/overview');
      } else {
        setError(res.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError(err.message || 'Unable to connect to Authentication Engine.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillDemoAccount = (demoEmail, demoPw) => {
    setEmail(demoEmail);
    setPassword(demoPw);
  };

  const backToEcoSenseUrl =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? 'http://localhost:8000'
      : 'https://eco-sense-ai-zeta.vercel.app/';

  return (
    <div className="min-h-screen w-full bg-transparent flex items-center justify-center p-5 relative">
      {/* Top-Left Navigation Button */}
      <a
        href={backToEcoSenseUrl}
        onClick={(e) => {
          if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
            e.preventDefault();
            window.location.href = backToEcoSenseUrl;
          }
        }}
        id="auth-back-btn"
        className="fixed top-6 left-6 inline-flex items-center gap-2 px-4 py-[9px] rounded-lg bg-[#065F46] hover:bg-[#059669] border border-[#10B981] hover:border-[#34D399] text-white text-[13px] font-semibold shadow-[0_2px_8px_rgba(6,95,70,0.25)] hover:shadow-[0_4px_14px_rgba(16,185,129,0.35)] transition-all duration-200 hover:-translate-y-0.5 z-50 group cursor-pointer"
        title="Back to Eco Sense AI"
      >
        <span className="text-sm font-bold leading-none transition-transform duration-200 group-hover:-translate-x-0.5">
          ←
        </span>
        <span>Back to Eco Sense AI</span>
      </a>

      {/* Centered Login Card */}
      <div className="w-full max-w-[440px] auth-glass-card p-10">
        <div className="text-[40px] text-center mb-3 leading-none" aria-hidden="true">
          🌲
        </div>

        <h1 className="font-['Outfit',sans-serif] text-2xl font-extrabold text-center mb-1.5 text-[#f9fafb]">
          Sign In to GreenPath
        </h1>
        <p className="text-[13px] text-[#9ca3af] text-center mb-[30px]">
          Environmental AI Analytics Platform
        </p>

        {error && (
          <div className="mb-5 p-3 rounded-lg bg-red-600/10 border border-red-600/20 text-[#ef4444] text-[13px] font-medium flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} id="login-form">
          <div className="flex flex-col gap-1.5 mb-5">
            <label
              htmlFor="email"
              className="text-xs font-bold text-[#9ca3af] uppercase tracking-[0.5px]"
            >
              EMAIL ADDRESS
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@university.edu"
              className="w-full bg-[rgba(4,14,9,0.58)] border border-[rgba(255,255,255,0.14)] rounded-lg px-3.5 py-2.5 text-[#f9fafb] text-sm placeholder-[#6b7280] focus:outline-none focus:border-[#10b981] focus:ring-[3px] focus:ring-[#10b981]/15 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5 mb-5">
            <label
              htmlFor="password"
              className="text-xs font-bold text-[#9ca3af] uppercase tracking-[0.5px]"
            >
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[rgba(4,14,9,0.58)] border border-[rgba(255,255,255,0.14)] rounded-lg px-3.5 py-2.5 text-[#f9fafb] text-sm placeholder-[#6b7280] focus:outline-none focus:border-[#10b981] focus:ring-[3px] focus:ring-[#10b981]/15 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#10b981] hover:bg-[#059669] text-white border-none rounded-lg py-3 font-semibold text-sm cursor-pointer transition-all mt-2.5 disabled:opacity-50 disabled:pointer-events-none"
          >
            {isSubmitting ? 'Signing In...' : 'Sign In'}
          </button>

          <button
            type="button"
            id="demo-login-btn"
            onClick={() => fillDemoAccount('admin@greenpath.ai', 'Admin@GreenPath2024')}
            className="w-full flex items-center justify-center gap-2 mt-3 py-[11px] px-4 bg-[#065F46]/15 hover:bg-[#065F46]/25 border border-[#10B981]/45 hover:border-[#10B981] rounded-lg text-[#10B981] hover:text-[#34D399] text-[13.5px] font-semibold tracking-[0.2px] cursor-pointer transition-all"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>Try Demo Login</span>
          </button>
        </form>

        <div className="mt-6 text-[13px] text-[#9ca3af] text-center">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#10b981] hover:text-[#34d399] font-semibold">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};
