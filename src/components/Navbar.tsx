import React from 'react';
import { User } from '../types';
import { LogOut, ShieldCheck, LayoutDashboard } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  user: User;
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const location = useLocation();

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2.5 rounded-2xl shadow-xl shadow-indigo-200 group-hover:rotate-6 transition-transform">
            <LayoutDashboard className="text-white" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl text-slate-900 leading-none tracking-tight">TOÁN HỌC 6</span>
            <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Hành trình khám phá</span>
          </div>
        </Link>

        <div className="flex items-center gap-4 sm:gap-8">
          {user.role === 'admin' && (
            <Link
              to="/admin"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-extrabold text-sm transition-all ${location.pathname === '/admin' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-slate-100'}`}
            >
              <ShieldCheck size={18} />
              <span className="hidden sm:inline">QUẢN TRỊ</span>
            </Link>
          )}

          <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
            <div className="text-right hidden md:block">
              <p className="text-sm font-black text-slate-900 leading-none mb-1">{user.name}</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">{user.role === 'admin' ? 'Quản trị viên' : 'Học sinh'}</p>
            </div>
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <img src={user.avatar} alt="" className="relative w-11 h-11 rounded-full bg-white border-2 border-white shadow-sm object-cover" />
            </div>
            
            <button
              onClick={onLogout}
              className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all border border-transparent hover:border-rose-100"
              title="Đăng xuất"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
