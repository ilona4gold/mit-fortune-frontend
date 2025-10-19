import React from 'react'
export default function MoonBadge({ text }: { text: string }){
  return <div className="badge" title="Лунный модификатор">{text}</div>
}