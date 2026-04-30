export type TeamRole = {
  id: string
  title: string
  duty: string
}

export type Team = {
  name: string
  members: Record<string, string>
}

export const roles: TeamRole[] = [
  {
    id: 'coder',
    title: 'Coder',
    duty: 'пишет код',
  },
  {
    id: 'debugger',
    title: 'Debugger',
    duty: 'ищет ошибки',
  },
  {
    id: 'speaker',
    title: 'Speaker',
    duty: 'объясняет решение',
  },
  {
    id: 'tester',
    title: 'Tester',
    duty: 'проверяет работу',
  },
]

export const createInitialTeam = (): Team => ({
  name: 'Callback Breakers',
  members: roles.reduce<Record<string, string>>((acc, role) => {
    acc[role.id] = ''
    return acc
  }, {}),
})
