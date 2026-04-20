import { fetchEmployer } from '../../../lib/api';

async function getData(id: string) {
  try { return await fetchEmployer(id); } catch { return null; }
}

export default async function EmployerDetailPage({ params }: { params: { id: string } }) {
  const employer = await getData(params.id);
  if (!employer) return <div className="text-navy-400">Employer not found</div>;

  return (
    <div>
      <a href="/employers" className="text-amber-400 text-sm hover:underline mb-6 block">← Back to Employers</a>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-white text-xl font-bold">{employer.property_name}</h1>
                <p className="text-navy-300">{employer.property_type} · {employer.area_locality}, {employer.city}</p>
              </div>
              {employer.gstin_verified && (
                <span className="bg-green-500/20 text-green-400 text-xs px-3 py-1 rounded-full">✓ GST Verified</span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-navy-400 text-xs mb-1">Dignity Score</p>
                <p className="text-amber-400 font-bold text-lg">{(employer.dignity_score ?? 0).toFixed(1)}</p>
              </div>
              <div>
                <p className="text-navy-400 text-xs mb-1">Plan</p>
                <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full">{employer.plan ?? 'GROWTH'}</span>
              </div>
              <div>
                <p className="text-navy-400 text-xs mb-1">Confirm Gate</p>
                <span className={`text-xs px-2 py-1 rounded-full ${employer.confirm_gate_blocked ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                  {employer.confirm_gate_blocked ? 'Blocked' : 'Clear'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-3">Admin Actions</h2>
            <div className="space-y-2">
              <button className="w-full bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-lg text-sm hover:bg-green-500/30">Verify GSTIN</button>
              <button className="w-full bg-amber-500/20 text-amber-400 border border-amber-500/30 px-4 py-2 rounded-lg text-sm hover:bg-amber-500/30">Clear Confirm Gate</button>
              <button className="w-full bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-lg text-sm hover:bg-red-500/30">Suspend Employer</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
