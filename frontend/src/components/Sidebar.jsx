import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Hexagon, History, Bell, Thermometer, MapPin, Download, Settings, KeyRound, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const baseLink = 'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-black/5 dark:hover:bg-white/5';

function LinkItem({ to, icon: Icon, label, onClick }) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => `${baseLink} ${isActive ? 'bg-accent/15 text-accent' : 'text-text'}`}
    >
      <Icon size={18} className="shrink-0" />
      <span className="truncate">{label}</span>
    </NavLink>
  );
}

export default function Sidebar({ mobile = false, open = false, onClose, className = '' }) {
  const { isAdmin } = useAuth();

  const shellClass = mobile
    ? `fixed inset-y-0 left-0 z-40 flex w-[88vw] max-w-xs flex-col border-r border-border bg-surface shadow-soft transition-transform duration-200 md:hidden ${open ? 'translate-x-0' : '-translate-x-full'}`
    : `h-full shrink-0 flex-col border-r border-border bg-surface ${className}`;

  const closeAfterNavigate = mobile ? onClose : undefined;

  return (
    <aside className={shellClass}>
      <div className="flex items-center justify-between border-b border-border p-4">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-lg text-accent">🐝</div>
          <div className="min-w-0">
            <div className="truncate font-semibold">Beehive Monitor</div>
            <div className="truncate text-xs text-muted">Monitoring workspace</div>
          </div>
        </div>
        {mobile && (
          <button className="btn btn-ghost h-9 w-9 shrink-0 p-0" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <LinkItem to="/" icon={LayoutDashboard} label="Dashboard" onClick={closeAfterNavigate} />
        <LinkItem to="/hives" icon={Hexagon} label="Hives" onClick={closeAfterNavigate} />
        <LinkItem to="/history" icon={History} label="History" onClick={closeAfterNavigate} />
        <LinkItem to="/alerts" icon={Bell} label="Alerts" onClick={closeAfterNavigate} />
        <LinkItem to="/sensors" icon={Thermometer} label="Sensors" onClick={closeAfterNavigate} />
        <LinkItem to="/map" icon={MapPin} label="Map" onClick={closeAfterNavigate} />
        <LinkItem to="/export" icon={Download} label="Export" onClick={closeAfterNavigate} />
        <LinkItem to="/settings" icon={Settings} label="Settings" onClick={closeAfterNavigate} />
        {isAdmin && (
          <div className="pt-3">
            <div className="px-2 pb-1 text-xs uppercase text-muted">Admin</div>
            <LinkItem to="/admin/devices" icon={KeyRound} label="Device Keys" onClick={closeAfterNavigate} />
          </div>
        )}
      </nav>

      <div className="border-t border-border p-4 text-xs text-muted">
        <div>Viewer can read-only.</div>
        <div>Admin can manage hives &amp; devices.</div>
      </div>
    </aside>
  );
}
