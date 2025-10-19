export function moonPhase(){
  const ms = Date.now() - new Date('2001-01-01T00:00:00Z').getTime()
  const days = ms / 86400000
  const lun = (days / 29.53058867) % 1
  const age = (lun < 0 ? lun + 1 : lun) * 29.53058867
  if (age < 1.84566) return {key:'new',   text:'🌑 Новолуние: наблюдай, не торопи события.'}
  if (age < 5.53699) return {key:'first', text:'🌓 Первая четверть: время действовать.'}
  if (age < 13.91963) return {key:'full',  text:'🌕 Полнолуние: многое прояснится.'}
  if (age < 21.30228) return {key:'last',  text:'🌗 Последняя четверть: отсечь лишнее.'}
  return {key:'waning', text:'🌘 Убывающая: отпускать и настраиваться.'}
}