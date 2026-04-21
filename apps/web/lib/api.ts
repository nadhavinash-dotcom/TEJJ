import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
const ADMIN_SECRET = process.env.ADMIN_SECRET ?? '';

export const adminApi = axios.create({
  baseURL: API_URL,
  headers: {
    'x-admin-secret': ADMIN_SECRET,
    'Content-Type': 'application/json',
  },
});

export async function fetchWorkers(params?: Record<string, string>) {
  const res = await adminApi.get('/admin/workers', { params });
  return res.data.data;
}

export async function fetchWorker(id: string) {
  const res = await adminApi.get(`/admin/workers/${id}`);
  return res.data.data;
}

export async function fetchEmployers(params?: Record<string, string>) {
  const res = await adminApi.get('/admin/employers', { params });
  return res.data.data;
}

export async function fetchEmployer(id: string) {
  const res = await adminApi.get(`/admin/employers/${id}`);
  return res.data.data;
}

export async function fetchJobs(params?: Record<string, string>) {
  const res = await adminApi.get('/admin/jobs', { params });
  return res.data.data;
}

export async function fetchMatches(params?: Record<string, string>) {
  const res = await adminApi.get('/admin/matches', { params });
  return res.data.data;
}

export async function fetchWhisperPosts(params?: Record<string, string>) {
  const res = await adminApi.get('/admin/whisper', { params });
  return res.data.data;
}

export async function fetchPlatformAnalytics() {
  const res = await adminApi.get('/analytics/platform');
  return res.data.data;
}

export async function fetchMarketRates() {
  const res = await adminApi.get('/market-rates');
  return res.data.data;
}
