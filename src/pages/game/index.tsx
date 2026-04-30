import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Play,
  RotateCcw,
  ShieldCheck,
  Skull,
  Swords,
  Trophy,
} from 'lucide-react'
import { rooms } from '../../entities/room/model'
import {
  getRandomExtraTask,
  validateExtraTaskAnswer,
  validateRoomAnswer,
} from '../../entities/room/validation'
import type { ExtraTask } from '../../entities/room/validation'
import { createInitialTeam, roles } from '../../entities/team/model'
import type { Team } from '../../entities/team/model'
import { CodeAnswerEditor } from '../../features/code-answer/CodeAnswerEditor'
import { TeamSetup } from '../../features/team-setup/TeamSetup'
import { DungeonBoard } from '../../widgets/dungeon-board/DungeonBoard'
import { ScorePanel } from '../../widgets/score-panel/ScorePanel'
import { IconButton } from '../../shared/ui/IconButton'

type GamePhase = 'setup' | 'playing' | 'finished'

export function GamePage() {
  const [phase, setPhase] = useState<GamePhase>('setup')
  const [activeRoomId, setActiveRoomId] = useState(rooms[0].id)
  const [completedRoomIds, setCompletedRoomIds] = useState<string[]>([])
  const [score, setScore] = useState(0)
  const [team, setTeam] = useState<Team>(() => createInitialTeam())
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [checkMessage, setCheckMessage] = useState('')
  const [checkStatus, setCheckStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [extraTask, setExtraTask] = useState<ExtraTask | null>(null)
  const [extraAnswer, setExtraAnswer] = useState('')
  const [extraError, setExtraError] = useState('')
  const [transitionTitle, setTransitionTitle] = useState('')

  const activeRoomIndex = rooms.findIndex((room) => room.id === activeRoomId)
  const activeRoom = rooms[activeRoomIndex] ?? rooms[0]
  const ActiveIcon = activeRoom.Icon
  const activeAnswer = answers[activeRoom.id] ?? ''

  const canGoBack = activeRoomIndex > 0
  const canGoNext = activeRoomIndex < rooms.length - 1 && completedRoomIds.includes(activeRoom.id)

  const teamMembers = useMemo(
    () => roles.map((role) => ({ ...role, member: team.members[role.id]?.trim() || 'Не назначен' })),
    [team.members],
  )

  const rulesSummary = useMemo(
    () => [
      'Команды по 2-4 человека.',
      'Каждая комната открывается после правильной отправки ответа.',
      'Неверный ответ запускает обязательный бой со скелетом.',
      'После комнаты роли можно сменить.',
    ],
    [],
  )

  const clearExtraTask = () => {
    setExtraTask(null)
    setExtraAnswer('')
    setExtraError('')
  }

  const selectRoom = (roomId: string) => {
    setActiveRoomId(roomId)
    setCheckMessage('')
    setCheckStatus('idle')
    clearExtraTask()
  }

  const moveToRoom = (roomId: string, title: string) => {
    setTransitionTitle(title)
    window.setTimeout(() => {
      setActiveRoomId(roomId)
      setTransitionTitle('')
    }, 720)
  }

  const startGame = () => {
    setPhase('playing')
    setActiveRoomId(rooms[0].id)
    setCompletedRoomIds([])
    setScore(0)
    setAnswers({})
    setCheckMessage('')
    setCheckStatus('idle')
    clearExtraTask()
    setTransitionTitle('')
  }

  const completeRoom = () => {
    if (completedRoomIds.includes(activeRoom.id)) {
      return
    }

    setCompletedRoomIds((currentRoomIds) => [...currentRoomIds, activeRoom.id])
    setScore((currentScore) => currentScore + 10)
    setCheckMessage('')
    setCheckStatus('idle')
    clearExtraTask()

    const nextRoom = rooms[activeRoomIndex + 1]
    if (nextRoom) {
      moveToRoom(nextRoom.id, nextRoom.title)
      return
    }

    setTransitionTitle('Выход из подземелья')
    window.setTimeout(() => {
      setTransitionTitle('')
      setPhase('finished')
    }, 720)
  }

  const checkAnswer = () => {
    const result = validateRoomAnswer(activeRoom.id, activeAnswer)
    setCheckMessage(result.message)
    setCheckStatus(result.ok ? 'success' : 'error')
  }

  const submitAnswer = () => {
    const result = validateRoomAnswer(activeRoom.id, activeAnswer)
    setCheckMessage(result.message)
    setCheckStatus(result.ok ? 'success' : 'error')

    if (result.ok) {
      completeRoom()
      return
    }

    setExtraTask(getRandomExtraTask(activeRoom.id))
    setExtraAnswer('')
    setExtraError('')
  }

  const submitExtraTask = () => {
    if (!extraTask) {
      return
    }

    if (validateExtraTaskAnswer(extraTask, extraAnswer)) {
      clearExtraTask()
      setCheckMessage('Скелет побежден. Исправьте основной ответ и отправьте работу снова.')
      setCheckStatus('error')
      return
    }

    setExtraError('Скелет отбил удар. Ответьте на мини-задание правильно.')
  }

  const resetGame = () => {
    setPhase('setup')
    setActiveRoomId(rooms[0].id)
    setCompletedRoomIds([])
    setScore(0)
    setTeam(createInitialTeam())
    setAnswers({})
    setCheckMessage('')
    setCheckStatus('idle')
    clearExtraTask()
    setTransitionTitle('')
  }

  return (
    <main className={`app-shell dungeon-room-${activeRoom.id}`}>
      <header className="dungeon-title">
        <p className="eyebrow">Командная игра на 60-90 минут</p>
        <h1>JS Dungeon: Побег из Callback Hell</h1>
        <div className="title-runes" aria-hidden="true">
          ▓▒░ ◆ ░▒▓
        </div>
      </header>

      {phase === 'setup' ? (
        <section className="gate-screen" aria-labelledby="start-title">
          <div className="gate-hero">
            <div className="pixel-door" aria-hidden="true">
              <span />
            </div>
            <div>
              <h2 id="start-title">Вход в подземелье</h2>
              <p className="subtitle">
                Заполните название команды и распределите роли. После старта первая
                комната откроется автоматически, а результат будет подсчитан в конце.
              </p>
              <div className="challenge-meta">
                <span className="badge">
                  <Clock className="icon" aria-hidden="true" />
                  7 комнат
                </span>
                <span className="badge">
                  <Swords className="icon" aria-hidden="true" />
                  2-4 игрока
                </span>
              </div>
            </div>
          </div>

          <div className="setup-grid">
            <TeamSetup team={team} onChange={setTeam} />
            <section className="panel" aria-labelledby="rules-title">
              <h2 id="rules-title">Правила входа</h2>
              <div className="checklist">
                {rulesSummary.map((rule) => (
                  <div className="check-item" key={rule}>
                    <ShieldCheck className="icon" aria-hidden="true" />
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
              <button className="primary-button start-button" type="button" onClick={startGame}>
                <Play className="icon" aria-hidden="true" />
                Начать игру
              </button>
            </section>
          </div>
        </section>
      ) : null}

      {phase === 'playing' ? (
        <div className="game-layout">
          <div className="dungeon-main">
            <DungeonBoard
              rooms={rooms}
              activeRoomId={activeRoom.id}
              completedRoomIds={completedRoomIds}
              onSelectRoom={selectRoom}
            />

            <div className="content-grid">
              <section className="panel" aria-labelledby="challenge-title">
                <div className="challenge-header">
                  <span className="challenge-icon">
                    <ActiveIcon className="icon" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 id="challenge-title">{activeRoom.title}</h2>
                    <div className="challenge-meta">
                      <span className="badge">{activeRoom.topic}</span>
                      <span className="badge">
                        Комната {activeRoomIndex + 1} из {rooms.length}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="story">{activeRoom.story}</p>

                <div className={`room-scene scene-${activeRoom.id}`} aria-hidden="true">
                  <span className="scene-torch left" />
                  <span className="scene-torch right" />
                  <span className="scene-glyph glyph-a" />
                  <span className="scene-glyph glyph-b" />
                  <span className="scene-platform" />
                </div>

                <div className="task-box">
                  <strong>Задание</strong>
                  <p>{activeRoom.task}</p>
                  <pre className="code-block">
                    <code>{activeRoom.code}</code>
                  </pre>
                </div>

                <div className="checklist">
                  {activeRoom.checks.map((check) => (
                    <div className="check-item" key={check}>
                      <ShieldCheck className="icon" aria-hidden="true" />
                      <span>{check}</span>
                    </div>
                  ))}
                </div>

                <CodeAnswerEditor
                  value={activeAnswer}
                  status={checkStatus}
                  message={checkMessage}
                  onChange={(value) => {
                    setAnswers((currentAnswers) => ({
                      ...currentAnswers,
                      [activeRoom.id]: value,
                    }))
                    setCheckMessage('')
                    setCheckStatus('idle')
                  }}
                  onCheck={checkAnswer}
                  onSubmit={submitAnswer}
                />

                <div className="footer-actions">
                  <IconButton
                    label="Предыдущая комната"
                    Icon={ArrowLeft}
                    disabled={!canGoBack}
                    onClick={() => selectRoom(rooms[activeRoomIndex - 1].id)}
                  />
                  <IconButton
                    label="Следующая комната"
                    Icon={ArrowRight}
                    disabled={!canGoNext}
                    onClick={() => selectRoom(rooms[activeRoomIndex + 1].id)}
                  />
                </div>
              </section>

              <div>
                <TeamSetup team={team} onChange={setTeam} />
                <section className="panel rules-panel" aria-labelledby="party-title">
                  <h2 id="party-title">Отряд</h2>
                  <div className="role-list">
                    {teamMembers.map((role) => (
                      <div className="role-item" key={role.id}>
                        <span className="role-name">{role.title}</span>
                        <span className="role-duty">{role.member}</span>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>

          <ScorePanel
            score={score}
            onScore={(points) => setScore((currentScore) => currentScore + points)}
            onReset={resetGame}
          />
        </div>
      ) : null}

      {phase === 'finished' ? (
        <section className="gate-screen result-screen" aria-labelledby="finish-title">
          <div className="result-medal">
            <Trophy className="icon" aria-hidden="true" />
          </div>
          <h2 id="finish-title">Подземелье пройдено</h2>
          <p className="subtitle">
            Команда {team.name || 'без названия'} выбралась из Callback Hell.
          </p>
          <div className="final-score">{score}</div>
          <p className="score-caption">итоговых очков</p>

          <div className="setup-grid">
            <section className="panel">
              <h2>Состав команды</h2>
              <div className="role-list">
                {teamMembers.map((role) => (
                  <div className="role-item" key={role.id}>
                    <span className="role-name">{role.title}</span>
                    <span className="role-duty">{role.member}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="panel">
              <h2>Комнаты</h2>
              <div className="progress-list">
                {rooms.map((room, index) => (
                  <div className="progress-row done" key={room.id}>
                    <span>{index + 1}</span>
                    <span>{room.title}</span>
                    <span>пройдена</span>
                  </div>
                ))}
              </div>
              <button className="ghost-button start-button" type="button" onClick={resetGame}>
                <RotateCcw className="icon" aria-hidden="true" />
                Новая игра
              </button>
            </section>
          </div>
        </section>
      ) : null}

      {extraTask ? (
        <div className="modal-backdrop" role="presentation">
          <section className="modal skeleton-modal" role="dialog" aria-modal="true" aria-labelledby="wrong-answer-title">
            <div className="battle-scene" aria-hidden="true">
              <div className="pixel-skeleton">
                <span className="skull-head" />
                <span className="skull-body" />
                <span className="skull-arm left" />
                <span className="skull-arm right" />
                <span className="skull-leg left" />
                <span className="skull-leg right" />
              </div>
              <div className="pixel-hero" />
            </div>

            <h2 id="wrong-answer-title">Скелет требует ответ</h2>
            <p className="story">
              Основное решение неверное. Чтобы вернуться к комнате, решите короткое
              испытание. Оно рассчитано примерно на одну минуту.
            </p>
            <div className="task-box">
              <strong>Мини-задание</strong>
              <p>{extraTask.prompt}</p>
            </div>
            <label className="extra-answer-label" htmlFor="extra-answer">
              Ответ
            </label>
            <input
              id="extra-answer"
              className="extra-answer-input"
              value={extraAnswer}
              onChange={(event) => {
                setExtraAnswer(event.target.value)
                setExtraError('')
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  submitExtraTask()
                }
              }}
              autoFocus
            />
            {extraError ? <div className="check-result error">{extraError}</div> : null}
            <div className="footer-actions">
              <button className="primary-button" type="button" onClick={submitExtraTask}>
                <Skull className="icon" aria-hidden="true" />
                Ударить скелета
              </button>
            </div>
          </section>
        </div>
      ) : null}

      {transitionTitle ? (
        <div className="room-transition" role="status">
          <div className="transition-gate" />
          <p>{transitionTitle}</p>
        </div>
      ) : null}
    </main>
  )
}
