import React, { useEffect, useState } from 'react'
import { initTelegram } from '@/lib/telegram'
import ThrowBoard from '@/components/ThrowBoard'
import FinalCard from '@/components/FinalCard'

type Final = {
  attempts: number
  pair_index: number | null
  cooldown_sec?: number
  moon?: { key: string, text: string }
} | null

export default function App(){
  const [final, setFinal] = useState<Final>(null)
  const groupUrl = import.meta.env.VITE_GROUP_URL

  useEffect(()=>{ initTelegram() }, [])

  return (
    <div className="container">
      <div style={{margin:'16px 0'}}>
        <h2 style={{margin:'0 0 8px'}}>Men_in_therapy · Гадание «Двойняшки»</h2>
        <p className="muted" style={{margin:0}}>Три броска, ищи пару. Лунная фаза добавит оттенок смысла.</p>
      </div>
      {!final && <ThrowBoard onFinal={(r)=> setFinal({ attempts: r.attempts, pair_index: r.pair_index, cooldown_sec: r.cooldown_sec, moon: r.moon })} />}
      {final && <FinalCard pairIndex={final.pair_index} moon={final.moon} groupUrl={groupUrl} />}
      <div className="muted" style={{marginTop:16,fontSize:12}}>Развлекательный контент. Не заменяет консультаций специалистов.</div>
    </div>
  )
}