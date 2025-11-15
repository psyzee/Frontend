import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';
export async function fetchReceipts(apiKey){
  const cfg = apiKey ? { headers: { 'x-app-key': apiKey } } : {};
  const res = await axios.get(`${API_BASE}/receipts`, cfg);
  return res.data && res.data.receipts ? res.data.receipts : [];
}
export const API_BASE_URL = API_BASE;
