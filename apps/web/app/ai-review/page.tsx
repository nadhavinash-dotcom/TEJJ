import { adminApi } from '../../lib/api';

async function getData() {
  try {
    const res = await adminApi.get('/admin/ai-review');
    return res.data.data;
  } catch { return []; }
}

export default async function AIReviewPage() {
  const items = await getData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">AI Review Queue</h1>
        <span className="text-navy-400 text-sm">Low confidence scores flagged for human review</span>
      </div>

      <div className="space-y-3">
        {(items ?? []).map((item: any) => (
          <div key={item._id} className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-white font-medium">{item.worker_skill ?? 'Worker'}</span>
              <span className="text-amber-400 font-bold">AI Score: {(item.avg_score ?? 0).toFixed(1)}</span>
            </div>
            {item.skill_video_url && (
              <a href={item.skill_video_url} target="_blank" rel="noopener noreferrer" className="text-blue-400 text-sm hover:underline">View video →</a>
            )}
            <div className="flex gap-2 mt-3">
              <button className="bg-green-600/20 text-green-400 border border-green-500/30 px-4 py-1.5 rounded-lg text-sm">Approve Score</button>
              <button className="bg-amber-600/20 text-amber-400 border border-amber-500/30 px-4 py-1.5 rounded-lg text-sm">Override Score</button>
            </div>
          </div>
        ))}
        {(!items?.length) && (
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-8 text-center">
            <span className="text-4xl block mb-3">✅</span>
            <p className="text-white font-medium">No items in AI review queue</p>
          </div>
        )}
      </div>
    </div>
  );
}
