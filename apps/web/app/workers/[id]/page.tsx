import { fetchWorker } from '../../../lib/api';
import { SKILL_LIST } from '@tejj/utils';

async function getData(id: string) {
  try { return await fetchWorker(id); } catch { return null; }
}

export default async function WorkerDetailPage({ params }: { params: { id: string } }) {
  const worker = await getData(params.id);
  if (!worker) return <div className="text-navy-400">Worker not found</div>;

  const skill = SKILL_LIST.find((s) => s.id === worker.primary_skill);

  return (
    <div>
      <a href="/workers" className="text-amber-400 text-sm hover:underline mb-6 block">← Back to Workers</a>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-5xl">{skill?.icon ?? '👤'}</span>
              <div>
                <h1 className="text-white text-xl font-bold">{skill?.label ?? 'Worker'}</h1>
                <p className="text-navy-300">{worker.years_experience} years experience · {worker.home_city}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-navy-400 text-xs mb-1">Status</p>
                <span className={`px-2 py-1 rounded-full text-xs ${worker.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-navy-700 text-navy-400'}`}>{worker.status}</span>
              </div>
              <div>
                <p className="text-navy-400 text-xs mb-1">Trust Score</p>
                <p className="text-amber-400 font-bold text-lg">{(worker.trust_score ?? 0).toFixed(1)}</p>
              </div>
              <div>
                <p className="text-navy-400 text-xs mb-1">Min Pay</p>
                <p className="text-white">₹{worker.min_pay_per_shift?.toLocaleString('en-IN')}/shift</p>
              </div>
              <div>
                <p className="text-navy-400 text-xs mb-1">Phone</p>
                <p className="text-white">{worker.phone_number ?? '—'}</p>
              </div>
            </div>
          </div>

          {worker.ai_score && (
            <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
              <h2 className="text-white font-semibold mb-3">AI Video Score</h2>
              {Object.entries(worker.ai_score).map(([k, v]: [string, any]) => (
                <div key={k} className="flex items-center justify-between mb-2">
                  <span className="text-navy-300 text-sm capitalize">{k}</span>
                  <span className="text-amber-400 font-semibold">{v.toFixed(1)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <h2 className="text-white font-semibold mb-3">Admin Actions</h2>
            <div className="space-y-2">
              <button className="w-full bg-red-500/20 text-red-400 border border-red-500/30 px-4 py-2 rounded-lg text-sm hover:bg-red-500/30">Suspend Worker</button>
              <button className="w-full bg-amber-500/20 text-amber-400 border border-amber-500/30 px-4 py-2 rounded-lg text-sm hover:bg-amber-500/30">Reset Trust Score</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
