import React from 'react'
import MoonBadge from './MoonBadge'

function finalText(index: number | null){
  if(index === 1) return '✨ Пара с первого броска — сильный знак. Дверь открыта.'
  if(index === 2) return '➿ Пара со второго — шанс реален, но нужна встречная тяга.'
  if(index === 3) return '🌗 Пара с третьего — ещё не время, но тонкая возможность есть.'
  return '🌫 Ты ещё не готова услышать ответ. Возвращайся позже.'
}

export default function FinalCard({ pairIndex, moon, groupUrl }: { pairIndex: number|null, moon?: {key:string,text:string}, groupUrl?: string }){
  return (
    <div className="card">
      <div className="center" style={{marginBottom:12}}>
        <h3 style={{margin:'8px 0'}}>Итог расклада</h3>
        <p style={{margin:'8px 0'}}>{finalText(pairIndex)}</p>
        {moon?.text && <MoonBadge text={moon.text} />}
      </div>
      <div className="row">
        {groupUrl && <a className="btn" href={groupUrl} target="_blank" rel="noreferrer">Вступить в группу</a>}
        <a className="btn" href="#" onClick={()=>location.reload()}>Новый расклад</a>
      </div>
    </div>
  )
}