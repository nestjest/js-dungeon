export type ScoreAction = {
  id: string
  label: string
  points: number
}

export const scoreActions: ScoreAction[] = [
  { id: 'solved', label: 'Решили задание', points: 10 },
  { id: 'explained', label: 'Объяснили решение', points: 5 },
  { id: 'clean-code', label: 'Аккуратный код', points: 3 },
  { id: 'first', label: 'Сделали раньше всех', points: 3 },
  { id: 'hint', label: 'Подсказка преподавателя', points: -3 },
]
