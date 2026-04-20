import Link from 'next/link';
import { fetchEmployers } from '../../lib/api';

async function getData() {
  try { return await fetchEmployers(); } catch { return []; }
}

export default async function EmployersPage() {
  const employers = await getData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Employers</h1>
        <span className="text-navy-400 text-sm">{employers?.length ?? 0} total</span>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-navy-700">
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Property</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Type</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">City</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Dignity</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Plan</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(employers ?? []).map((e: any) => (
              <tr key={e._id} className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-colors">
                <td className="px-4 py-3">
                  <div className="text-white font-medium">{e.property_name}</div>
                  {e.gstin_verified && <span className="text-green-400 text-xs">✓ GST</span>}
                </td>
                <td className="px-4 py-3 text-navy-300 text-sm">{e.property_type}</td>
                <td className="px-4 py-3 text-navy-300 text-sm">{e.city}</td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-semibold ${(e.dignity_score ?? 0) >= 4 ? 'text-green-400' : 'text-amber-400'}`}>
                    {(e.dignity_score ?? 0).toFixed(1)}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs">{e.plan ?? 'GROWTH'}</span>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/employers/${e._id}`} className="text-amber-400 hover:underline text-sm">View</Link>
                </td>
              </tr>
            ))}
            {(!employers?.length) && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-navy-400">No employers found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
