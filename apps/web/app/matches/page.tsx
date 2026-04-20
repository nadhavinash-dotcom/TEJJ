import { fetchMatches } from '../../lib/api';

async function getData() {
  try { return await fetchMatches(); } catch { return []; }
}

export default async function MatchesPage() {
  const matches = await getData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Matches</h1>
        <span className="text-navy-400 text-sm">{matches?.length ?? 0} total</span>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-navy-700">
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Job</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Worker</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Status</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Method</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Matched At</th>
            </tr>
          </thead>
          <tbody>
            {(matches ?? []).map((m: any) => (
              <tr key={m._id} className="border-b border-navy-700/50 hover:bg-navy-700/30">
                <td className="px-4 py-3 text-white text-sm">{m.job_title ?? m.job_id}</td>
                <td className="px-4 py-3 text-navy-300 text-sm">{m.worker_skill ?? m.worker_id}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${m.status === 'MATCHED' ? 'bg-green-500/20 text-green-400' : m.status === 'ARRIVED' ? 'bg-blue-500/20 text-blue-400' : m.status === 'NO_SHOW' ? 'bg-red-500/20 text-red-400' : 'bg-navy-700 text-navy-400'}`}>
                    {m.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-navy-400 text-xs">{m.confirmed_method ?? '—'}</td>
                <td className="px-4 py-3 text-navy-400 text-xs">{m.matched_at ? new Date(m.matched_at).toLocaleString('en-IN') : '—'}</td>
              </tr>
            ))}
            {(!matches?.length) && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-navy-400">No matches found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
