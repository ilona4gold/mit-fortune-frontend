export function initTelegram(){
  const tg = (window as any).Telegram?.WebApp
  if(!tg) return null
  tg.ready()
  tg.expand()
  return tg
}

export async function apiFetch(path: string, body?: any){
  const tg = (window as any).Telegram?.WebApp
  const initData = tg?.initData || ''
  const base = import.meta.env.VITE_API_BASE
  const res = await fetch(`${base}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Telegram-InitiData': initData
    },
    body: body ? JSON.stringify(body) : '{}'
  })
  return res.json()
}