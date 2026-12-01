import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Trees,
  Activity,
  ShieldCheck,
  History,
  User as UserIcon,
  LogOut,
  CheckCircle2,
  ArrowLeft,
  BarChart3,
} from 'lucide-react';

export const PlatformOverviewPage = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [backendStatus, setBackendStatus] = useState(null);

  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const backendBase = isLocalhost ? '' : 'https://greenpath-e3hu.onrender.com';
  const backToEcoSenseUrl = isLocalhost
    ? 'http://localhost:8000'
    : 'https://eco-sense-ai-zeta.vercel.app/';

  useEffect(() => {
    let active = true;
    fetch(`${backendBase}/health`)
      .then((r) => r.json())
      .then((data) => {
        if (active) setBackendStatus(data);
      })
      .catch(() => {
        if (active) setBackendStatus({ status: 'unreachable' });
      });
    return () => {
      active = false;
    };
  }, [backendBase]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Demo Session Active</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Platform Overview
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            GreenPath AI — Environmental AI Analytics Platform
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={backToEcoSenseUrl}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#065F46] hover:bg-[#059669] border border-[#10B981] text-white text-xs font-semibold transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Eco Sense AI</span>
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-rose-950/60 border border-slate-700 hover:border-rose-700/60 text-slate-200 hover:text-rose-300 text-xs font-semibold transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <span>Authenticated Account</span>
            <UserIcon className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-lg font-bold text-white truncate">{user?.name || 'System Admin'}</p>
          <p className="text-xs text-slate-400 truncate">{user?.email}</p>
        </div>

        <div className="glass-card p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <span>Access Role</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-lg font-bold text-emerald-400 uppercase">
            {user?.role || user?.roles?.[0] || 'admin'}
          </p>
          <p className="text-xs text-slate-400">JWT-secured demo session</p>
        </div>

        <div className="glass-card p-6 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider">
            <span>Backend Service</span>
            <BarChart3 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-lg font-bold text-white capitalize">
            {backendStatus?.status || 'Checking...'}
          </p>
          <p className="text-xs text-slate-400">
            API v{backendStatus?.version || '2.0.0'}
          </p>
        </div>
      </div>

      <div className="glass-card p-6 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Trees className="w-5 h-5 text-emerald-400" />
          <span>Available GreenPath Sections</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {isAdmin && (
            <>
              <Link
                to="/admin/dashboard"
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-emerald-500/50 transition-all space-y-1.5"
              >
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div className="text-sm font-semibold text-white">Admin Hub</div>
                <div className="text-xs text-slate-400">Role & user management</div>
              </Link>
              <Link
                to="/admin/logs/activity"
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-emerald-500/50 transition-all space-y-1.5"
              >
                <Activity className="w-5 h-5 text-emerald-400" />
                <div className="text-sm font-semibold text-white">Activity Logs</div>
                <div className="text-xs text-slate-400">Platform audit events</div>
              </Link>
              <Link
                to="/admin/logs/logins"
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-emerald-500/50 transition-all space-y-1.5"
              >
                <History className="w-5 h-5 text-emerald-400" />
                <div className="text-sm font-semibold text-white">Login History</div>
                <div className="text-xs text-slate-400">Session access records</div>
              </Link>
            </>
          )}
          <Link
            to="/profile"
            className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-emerald-500/50 transition-all space-y-1.5"
          >
            <UserIcon className="w-5 h-5 text-emerald-400" />
            <div className="text-sm font-semibold text-white">Account Profile</div>
            <div className="text-xs text-slate-400">View current demo profile</div>
          </Link>
        </div>
      </div>
    </div>
  );
};
