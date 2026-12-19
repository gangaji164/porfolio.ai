import axios from 'axios'
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000', timeout: 60000 })
export async function sendChat(message, history) {
  const { data } = await api.post('/chat', { message, history })
  return data // { answer, sources }
}
export const wakeBackend = () => api.get('/health').catch(() => {})
