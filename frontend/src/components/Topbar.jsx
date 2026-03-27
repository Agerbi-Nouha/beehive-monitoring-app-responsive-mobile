import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { Sun, Moon, LogOut, Menu } from 'lucide-react';

export default function Topbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className="border-b border-border bg-surface px-3 py-3 sm:px-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <button className="btn btn-ghost h-9 w-9 p-0 md:hidden" onClick={onMenuClick} aria-label="Open menu">
            <Menu size={18} />
          </button>
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15">
              <span className="font-bold text-accent">🐝</span>
            </div>
            <div className="truncate font-semibold">Beehive Monitor</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          <button className="btn btn-ghost h-9 w-9 p-0" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="hidden min-w-0 items-center gap-2 sm:flex">
            <div className="truncate text-sm text-muted max-w-[220px]">{user?.email}</div>
            <span className="badge bg-accent/15 text-accent">{user?.role}</span>
          </div>
          <button className="btn btn-ghost h-9 w-9 p-0" onClick={logout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-2 sm:hidden">
        <span className="badge bg-accent/15 text-accent">{user?.role}</span>
        <div className="truncate text-xs text-muted">{user?.email}</div>
      </div>
    </div>
  );
}
