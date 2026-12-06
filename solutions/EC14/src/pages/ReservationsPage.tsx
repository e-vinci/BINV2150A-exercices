import type { Reservation } from "../models/reservation";
import type { Room } from "../models/room";

interface ReservationsPageProps {
  reservations: Reservation[];
  getRoom: (id: number) => Room | undefined;
  onCancel: (id: number) => void;
}

const ReservationsPage = ({ reservations, getRoom, onCancel }: ReservationsPageProps) => (
  <>
    <h1>Toutes les réservations</h1>
    {reservations.length === 0 && <p>Aucune réservation.</p>}
    <ul>
      {reservations.map((r) => (
        <li key={r.id}>
          {r.date}, {r.slot} : {getRoom(r.roomId)?.name ?? "Salle inconnue"} ({r.name}){" "}
          <button onClick={() => onCancel(r.id)}>Annuler</button>
        </li>
      ))}
    </ul>
  </>
);

export default ReservationsPage;