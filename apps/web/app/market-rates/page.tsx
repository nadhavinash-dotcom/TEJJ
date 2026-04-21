import { fetchMarketRates } from '../../lib/api';
import { SKILL_LIST } from '@tejj/utils';

async function getData() {
  try { return await fetchMarketRates(); } catch { return []; }
}

export default async function MarketRatesPage() {
  const rates = await getData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Market Rate Benchmarks</h1>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-navy-700">
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Skill</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">City</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">P25 (₹)</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Median (₹)</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">P75 (₹)</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Updated</th>
            </tr>
          </thead>
          <tbody>
            {(rates ?? []).map((r: any) => {
              const skill = SKILL_LIST.find((s) => s.id === r.skill);
              return (
                <tr key={r._id} className="border-b border-navy-700/50 hover:bg-navy-700/30">
                  <td className="px-4 py-3">
                    <span className="mr-2">{skill?.icon}</span>
                    <span className="text-white text-sm">{skill?.label ?? r.skill}</span>
                  </td>
                  <td className="px-4 py-3 text-navy-300 text-sm">{r.city}</td>
                  <td className="px-4 py-3 text-navy-300 text-sm">₹{r.p25?.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-amber-400 font-semibold">₹{r.median?.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-navy-300 text-sm">₹{r.p75?.toLocaleString('en-IN')}</td>
                  <td className="px-4 py-3 text-navy-500 text-xs">{r.updated_at ? new Date(r.updated_at).toLocaleDateString('en-IN') : '—'}</td>
                </tr>
              );
            })}
            {(!rates?.length) && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-navy-400">No market rates configured</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
