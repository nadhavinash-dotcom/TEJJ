'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [
  { href: '/', icon: '📊', label: 'Dashboard' },
  { href: '/workers', icon: '👷', label: 'Workers' },
  { href: '/employers', icon: '🏨', label: 'Employers' },
  { href: '/jobs', icon: '📋', label: 'Jobs' },
  { href: '/matches', icon: '✅', label: 'Matches' },
  { href: '/whisper', icon: '🔕', label: 'Whisper' },
  { href: '/community-admins', icon: '👥', label: 'Community' },
  { href: '/market-rates', icon: '📈', label: 'Market Rates' },
  { href: '/ai-review', icon: '🤖', label: 'AI Review' },
  { href: '/analytics', icon: '📉', label: 'Analytics' },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-56 bg-navy-900 border-r border-navy-800 flex flex-col">
      <div className="px-4 py-5 border-b border-navy-800">
        <span className="text-amber-400 font-bold text-xl">TEJJ</span>
        <span className="text-navy-400 text-xs ml-2">Admin</span>
      </div>
      <nav className="flex-1 py-4 overflow-y-auto">
        {NAV.map((item) => {
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${active ? 'bg-navy-800 text-white font-semibold' : 'text-navy-400 hover:text-white hover:bg-navy-800/50'}`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="px-4 py-3 border-t border-navy-800">
        <span className="text-navy-500 text-xs">v1.0.0</span>
      </div>
    </aside>
  );
}
