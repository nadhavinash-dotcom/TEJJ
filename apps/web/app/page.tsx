import { fetchPlatformAnalytics } from '../lib/api';

async function getStats() {
  try { return await fetchPlatformAnalytics(); } catch { return null; }
}

export default async function DashboardPage() {
  const stats = await getStats();

  const cards = [
    { icon: '👷', label: 'Total Workers', value: stats?.total_workers ?? '—' },
    { icon: '🏨', label: 'Total Employers', value: stats?.total_employers ?? '—' },
    { icon: '📋', label: 'Total Jobs', value: stats?.total_jobs ?? '—' },
    { icon: '✅', label: 'Total Matches', value: stats?.total_matches ?? '—' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Platform Overview</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <div className="text-3xl mb-2">{c.icon}</div>
            <div className="text-2xl font-bold text-white">{typeof c.value === 'number' ? c.value.toLocaleString('en-IN') : c.value}</div>
            <div className="text-navy-400 text-sm mt-1">{c.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
          <h2 className="text-white font-semibold mb-4">Quick Links</h2>
          <div className="grid grid-cols-2 gap-2">
            {[
              { href: '/workers', label: 'Manage Workers' },
              { href: '/employers', label: 'Manage Employers' },
              { href: '/jobs', label: 'View All Jobs' },
              { href: '/whisper', label: 'Whisper Queue' },
              { href: '/market-rates', label: 'Market Rates' },
              { href: '/analytics', label: 'Analytics' },
            ].map((l) => (
              <a key={l.href} href={l.href} className="bg-navy-700 hover:bg-navy-600 rounded-lg px-3 py-2 text-navy-300 hover:text-white text-sm transition-colors">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
