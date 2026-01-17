import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/discovery', label: 'Discovery' },
    { path: '/explore', label: 'Explore' },
    { path: '/hangar', label: 'Hangar' },
    { path: '/assessment', label: 'Assessment' },
    { path: '/economy', label: 'Economy' },
  ];

  return (
    <header className="bg-white border-b-2 border-slate-900 px-8 py-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="cursor-pointer" onClick={() => navigate('/')}>
          <h1 className="font-black text-3xl tracking-tighter uppercase">SKY UP</h1>
          <div className="text-xs font-mono text-slate-500 uppercase tracking-wider">Sky Industrial Platform</div>
        </div>

        <nav className="flex gap-8">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`font-bold text-sm uppercase tracking-wider transition-colors ${
                location.pathname === item.path
                  ? 'text-sky-600 underline decoration-2 underline-offset-4'
                  : 'text-slate-900 hover:text-sky-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
