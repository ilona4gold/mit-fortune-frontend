export type RollResp = {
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