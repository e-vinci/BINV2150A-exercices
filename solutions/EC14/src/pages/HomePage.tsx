import { Link } from "react-router";
import { useRoomFilters } from "../hooks/useRoomFilters";
import type { Room } from "../models/room";

interface HomePageProps {
  rooms: Room[];
}

const HomePage = ({ rooms }: HomePageProps) => {
  const { onlyProjector, setOnlyProjector, minCapacity, setMinCapacity, filteredRooms } =
    useRoomFilters(rooms);

  return (
    <>
      <h1>Salles d'étude</h1>

      <label>
        <input
          type="checkbox"
          checked={onlyProjector}
          onChange={(e) => setOnlyProjector(e.target.checked)}
        />
        Avec projecteur
      </label>

      <label>
        Capacité minimale :
        <input
          type="number"
          min={0}
          value={minCapacity}
          onChange={(e) => setMinCapacity(e.target.value)}
        />
      </label>

      {filteredRooms.length === 0 && <p>Aucune salle ne correspond.</p>}

      <ul>
        {filteredRooms.map((room) => (
          <li key={room.id}>
            <Link to={`/rooms/${room.id}`}>{room.name}</Link> : {room.capacity} places
            {room.hasProjector ? ", projecteur" : ""}
          </li>
        ))}
      </ul>
    </>
  );
};

export default HomePage;