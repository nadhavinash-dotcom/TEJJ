import { fetchPlatformAnalytics } from '../../lib/api';

async function getData() {
  try { return await fetchPlatformAnalytics(); } catch { return null; }
}

export default async function AnalyticsPage() {
  const data = await getData();

  const stats = [
    { label: 'Total Workers', value: data?.total_workers ?? 0, icon: '👷', color: 'text-amber-400' },
    { label: 'Total Employers', value: data?.total_employers ?? 0, icon: '🏨', color: 'text-blue-400' },
    { label: 'Total Jobs', value: data?.total_jobs ?? 0, icon: '📋', color: 'text-green-400' },
    { label: 'Total Matches', value: data?.total_matches ?? 0, icon: '✅', color: 'text-purple-400' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Platform Analytics</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <div className="text-3xl mb-2">{s.icon}</div>
            <div className={`text-3xl font-bold ${s.color}`}>{Number(s.value).toLocaleString('en-IN')}</div>
            <div className="text-navy-400 text-sm mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
