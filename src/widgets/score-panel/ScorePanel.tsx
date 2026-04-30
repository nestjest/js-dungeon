import { RotateCcw } from 'lucide-react'
import { scoreActions } from '../../features/score-action/model'

type ScorePanelProps = {
  score: number
  onScore: (points: number) => void
  onReset: () => void
}

export function ScorePanel({ score, onScore, onReset }: ScorePanelProps) {
  return (
    <aside className="score-panel" aria-label="Очки команды">
      <section className="score-card">
        <h2>Очки команды</h2>
        <div className="score-value">{score}</div>

        <div className="score-actions">
          {scoreActions.map((action) => (
            <button
              className={`score-button ${action.points > 0 ? 'positive' : 'negative'}`}
              key={action.id}
              type="button"
              onClick={() => onScore(action.points)}
            >
              <span>{action.label}</span>
              <span>{action.points > 0 ? `+${action.points}` : action.points}</span>
            </button>
          ))}
        </div>

        <button className="ghost-button start-button" type="button" onClick={onReset}>
          <RotateCcw className="icon" aria-hidden="true" />
          Сбросить игру
        </button>
      </section>
    </aside>
  )
}
