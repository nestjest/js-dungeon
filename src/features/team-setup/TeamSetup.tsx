import { Shuffle } from 'lucide-react'
import type { Team } from '../../entities/team/model'
import { roles } from '../../entities/team/model'

type TeamSetupProps = {
  team: Team
  onChange: (team: Team) => void
}

export function TeamSetup({ team, onChange }: TeamSetupProps) {
  const rotateRoles = () => {
    const values = roles.map((role) => team.members[role.id])
    const rotated = values.slice(1).concat(values[0] ?? '')
    const members = roles.reduce<Record<string, string>>((acc, role, index) => {
      acc[role.id] = rotated[index] ?? ''
      return acc
    }, {})

    onChange({ ...team, members })
  }

  return (
    <section className="panel" aria-labelledby="team-title">
      <div className="challenge-header">
        <div>
          <h2 id="team-title">Команда</h2>
          <p className="story">2-4 человека. Роли можно менять после каждой комнаты.</p>
        </div>
      </div>

      <div className="team-grid">
        <div className="team-row">
          <label htmlFor="team-name">Название</label>
          <input
            id="team-name"
            value={team.name}
            onChange={(event) => onChange({ ...team, name: event.target.value })}
          />
        </div>

        {roles.map((role) => (
          <div className="team-row" key={role.id}>
            <label htmlFor={role.id}>{role.title}</label>
            <input
              id={role.id}
              placeholder={role.duty}
              value={team.members[role.id]}
              onChange={(event) =>
                onChange({
                  ...team,
                  members: { ...team.members, [role.id]: event.target.value },
                })
              }
            />
          </div>
        ))}
      </div>

      <div className="footer-actions">
        <button className="ghost-button" type="button" onClick={rotateRoles}>
          <Shuffle className="icon" aria-hidden="true" />
          Сменить роли
        </button>
      </div>
    </section>
  )
}
