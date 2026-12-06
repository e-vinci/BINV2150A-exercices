import { Link, useParams } from "react-router";
import ReservationForm from "../components/ReservationForm";
import type { NewReservation, Reservation } from "../models/reservation";
import type { Room } from "../models/room";

interface RoomPageProps {
  getRoom: (id: number) => Room | undefined;
  getRoomReservations: (roomId: number) => Reservation[];
  addReservation: (reservation: NewReservation) => boolean;
}

const RoomPage = ({ getRoom, getRoomReservations, addReservation }: RoomPageProps) => {
  const { id } = useParams();
  const room = getRoom(Number(id));

  if (!room) {
    return (
      <>
        <p>Salle introuvable.</p>
        <Link to="/">Retour aux salles</Link>
      </>
    );
  }

  const roomReservations = getRoomReservations(room.id);

  return (
    <>
      <h1>{room.name}</h1>
      <p>Capacité : {room.capacity} places</p>
      <p>Projecteur : {room.hasProjector ? "oui" : "non"}</p>

      <h2>Réservations</h2>
      {roomReservations.length === 0 && <p>Aucune réservation.</p>}
      <ul>
        {roomReservations.map((r) => (
          <li key={r.id}>
            {r.date}, {r.slot} : {r.name}
          </li>
        ))}
      </ul>

      <h2>Réserver cette salle</h2>
      <ReservationForm roomId={room.id} onAdd={addReservation} />
    </>
  );
};

export default RoomPage;