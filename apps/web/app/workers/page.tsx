import Link from 'next/link';
import { fetchWorkers } from '../../lib/api';

async function getData() {
  try { return await fetchWorkers(); } catch { return []; }
}

export default async function WorkersPage() {
  const workers = await getData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Workers</h1>
        <span className="text-navy-400 text-sm">{workers?.length ?? 0} total</span>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-navy-700">
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Worker</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Skill</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">City</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Trust</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Status</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(workers ?? []).map((w: any) => (
              <tr key={w._id} className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-colors">
                <td className="px-4 py-3">
                  <div className="text-white font-medium">{w.phone_number ?? '—'}</div>
                  <div className="text-navy-400 text-xs">{w.years_experience}yr exp</div>
                </td>
                <td className="px-4 py-3 text-navy-300 text-sm">{w.primary_skill}</td>
                <td className="px-4 py-3 text-navy-300 text-sm">{w.home_city ?? '—'}</td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-semibold ${(w.trust_score ?? 0) >= 4 ? 'text-green-400' : (w.trust_score ?? 0) >= 3 ? 'text-amber-400' : 'text-red-400'}`}>
                    {(w.trust_score ?? 0).toFixed(1)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${w.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-navy-700 text-navy-400'}`}>
                    {w.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/workers/${w._id}`} className="text-amber-400 hover:underline text-sm">View</Link>
                </td>
              </tr>
            ))}
            {(!workers?.length) && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-navy-400">No workers found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
