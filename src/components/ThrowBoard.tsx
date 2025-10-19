import React, { useEffect, useState } from 'react'
import { apiFetch } from '@/lib/telegram'

type RollResp = {
  ok: boolean
  attempts: number
  pair_index: number | null
  colors: [string, string]
  is_pair: boolean
  is_final: boolean
  cooldown_sec?: number
  moon?: { key: string, text: string }
  message?: string
}

export default function ThrowBoard({ onFinal }: { onFinal: (resp: RollResp)=>void }){
  const [attempt, setAttempt] = useState(0)
  const [log, setLog] = useState<string[]>([])
  const [busy, setBusy] = useState(false)

  useEffect(()=>{
    apiFetch('/session/start').then((j)=>{
      if(!j.ok && j.cooldown_sec){
        setLog([`⏳ Подожди ещё ${Math.floor(j.cooldown_sec/3600)}ч ${Math.floor((j.cooldown_sec%3600)/60)}м`])
      }else{
        setLog(['Задай мысленно вопрос. У тебя 3 броска.'])
      }
    })
  }, [])

  async function roll(){
    if(busy) return
    setBusy(true)
    const j: RollResp = await apiFetch('/session/roll')
    if(!j.ok){
      setLog(l => [...l, j.message || 'Ошибка.'])
      setBusy(false)
      return
    }
    setAttempt(j.attempts)
    setLog(l => [...l, `Бросок ${j.attempts}/3 → ${j.colors[0]} + ${j.colors[1]} ${j.is_pair ? ' (пара!)' : ''}`])
    setBusy(false)
    if(j.is_final){
      onFinal(j)
    }
  }

  return (
    <div className="card">
      <div className="center" style={{marginBottom:12}}>
        <h3 style={{margin:'8px 0'}}>Ритуал из 3 бросков</h3>
        <p className="muted">Ищи пару. Если выпадет — смотри, на какой попытке.</p>
      </div>
      <div className="row" style={{marginBottom:12}}>
        <button className="btn btn-primary" onClick={roll} disabled={busy || attempt>=3}>
          {attempt>=3 ? 'Лимит бросков исчерпан' : (busy ? 'Бросаем…' : 'Бросить 🎲')}
        </button>
      </div>
      <div style={{whiteSpace:'pre-line'}}>
        {log.map((x,i)=><div key={i}>{x}</div>)}
      </div>
    </div>
  )
}