import Link from 'next/link';
import { fetchJobs } from '../../lib/api';

async function getData() {
  try { return await fetchJobs(); } catch { return []; }
}

const LANE_COLORS: Record<number, string> = { 1: 'text-red-400', 2: 'text-amber-400', 3: 'text-blue-400', 4: 'text-purple-400' };
const LANE_LABELS: Record<number, string> = { 1: '⚡ Flash', 2: '☀️ Same-Day', 3: '📋 Contract', 4: '🏢 Permanent' };

export default async function JobsPage() {
  const jobs = await getData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Jobs</h1>
        <span className="text-navy-400 text-sm">{jobs?.length ?? 0} total</span>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-navy-700">
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Job</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Lane</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Pay</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Openings</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Status</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Created</th>
            </tr>
          </thead>
          <tbody>
            {(jobs ?? []).map((j: any) => (
              <tr key={j._id} className="border-b border-navy-700/50 hover:bg-navy-700/30">
                <td className="px-4 py-3">
                  <div className="text-white font-medium">{j.job_title}</div>
                  <div className="text-navy-400 text-xs">{j.primary_skill}</div>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-sm font-medium ${LANE_COLORS[j.lane] ?? 'text-navy-400'}`}>{LANE_LABELS[j.lane] ?? `L${j.lane}`}</span>
                </td>
                <td className="px-4 py-3 text-amber-400 font-medium">₹{j.pay_rate?.toLocaleString('en-IN')}</td>
                <td className="px-4 py-3 text-navy-300 text-sm">{j.openings_filled}/{j.number_of_openings}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${j.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : j.status === 'FILLED' ? 'bg-blue-500/20 text-blue-400' : 'bg-navy-700 text-navy-400'}`}>
                    {j.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-navy-400 text-xs">{new Date(j.created_at).toLocaleDateString('en-IN')}</td>
              </tr>
            ))}
            {(!jobs?.length) && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-navy-400">No jobs found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
