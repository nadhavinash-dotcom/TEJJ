import { fetchWhisperPosts } from '../../lib/api';

async function getData() {
  try { return await fetchWhisperPosts({ status: 'PENDING' }); } catch { return []; }
}

export default async function WhisperPage() {
  const posts = await getData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Whisper Moderation</h1>
        <span className="bg-red-500/20 text-red-400 text-sm px-3 py-1 rounded-full">{posts?.length ?? 0} pending</span>
      </div>

      <div className="space-y-3">
        {(posts ?? []).map((p: any) => (
          <div key={p._id} className="bg-navy-800 border border-navy-700 rounded-xl p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded-full">{p.category}</span>
                {p.employer_locality && <span className="ml-2 text-navy-400 text-xs">📍 {p.employer_locality}</span>}
              </div>
              <span className="text-navy-500 text-xs">{p.created_at ? new Date(p.created_at).toLocaleDateString('en-IN') : ''}</span>
            </div>
            <p className="text-navy-300 text-sm mb-3">{p.complaint_text}</p>
            {p.transcribed_english && p.original_language !== 'en' && (
              <p className="text-navy-500 text-xs italic mb-3">Original ({p.original_language}): {p.complaint_text}</p>
            )}
            <div className="flex gap-2">
              <button className="bg-green-600/20 text-green-400 border border-green-500/30 px-4 py-1.5 rounded-lg text-sm hover:bg-green-600/30">Approve</button>
              <button className="bg-red-600/20 text-red-400 border border-red-500/30 px-4 py-1.5 rounded-lg text-sm hover:bg-red-600/30">Dismiss</button>
            </div>
          </div>
        ))}
        {(!posts?.length) && (
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-8 text-center">
            <span className="text-4xl block mb-3">✅</span>
            <p className="text-white font-medium">No pending whisper posts</p>
          </div>
        )}
      </div>
    </div>
  );
}
