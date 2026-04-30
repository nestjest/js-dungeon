import { Check, Lock } from 'lucide-react'
import type { Room } from '../../entities/room/model'

type DungeonBoardProps = {
  rooms: Room[]
  activeRoomId: string
  completedRoomIds: string[]
  onSelectRoom: (roomId: string) => void
}

export function DungeonBoard({
  rooms,
  activeRoomId,
  completedRoomIds,
  onSelectRoom,
}: DungeonBoardProps) {
  return (
    <section className="panel dungeon-map-panel" aria-labelledby="dungeon-title">
      <div className="challenge-header">
        <div>
          <h2 id="dungeon-title">Карта подземелья</h2>
          <p className="story">Маршрут идет от входа к вратам JSON. Каждая точка на карте - отдельная комната.</p>
        </div>
      </div>

      <div className="dungeon-map" aria-label="Маршрут комнат">
        {rooms.map((room, index) => {
          const isCompleted = completedRoomIds.includes(room.id)
          const isActive = activeRoomId === room.id
          const isLocked = index > completedRoomIds.length
          const Icon = room.Icon

          return (
            <button
              className={[
                'map-room',
                `map-room-${index + 1}`,
                isActive ? 'active' : '',
                isCompleted ? 'completed' : '',
                isLocked ? 'locked' : '',
              ].join(' ')}
              disabled={isLocked}
              key={room.id}
              type="button"
              onClick={() => onSelectRoom(room.id)}
            >
              <span className="map-room-index">{isCompleted ? <Check className="icon" /> : index + 1}</span>
              <span className="map-room-icon">{isLocked ? <Lock className="icon" /> : <Icon className="icon" />}</span>
              <span className="map-room-title">{room.title}</span>
              <span className="map-room-topic">{room.topic}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
