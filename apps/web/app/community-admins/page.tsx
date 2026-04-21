import { adminApi } from '../../lib/api';

async function getData() {
  try {
    const res = await adminApi.get('/admin/community-admins');
    return res.data.data;
  } catch { return []; }
}

export default async function CommunityAdminsPage() {
  const admins = await getData();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Community Admins</h1>
      </div>

      <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-navy-700">
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Phone</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">City</th>
              <th className="text-left px-4 py-3 text-navy-400 text-xs uppercase">Status</th>
            </tr>
          </thead>
          <tbody>
            {(admins ?? []).map((a: any) => (
              <tr key={a._id} className="border-b border-navy-700/50">
                <td className="px-4 py-3 text-white text-sm">{a.phone}</td>
                <td className="px-4 py-3 text-navy-300 text-sm">{a.city}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${a.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' : 'bg-navy-700 text-navy-400'}`}>{a.status}</span>
                </td>
              </tr>
            ))}
            {(!admins?.length) && (
              <tr><td colSpan={3} className="px-4 py-8 text-center text-navy-400">No community admins found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
