import { useState } from "react";
import type { FormEvent } from "react";
import { SLOTS } from "../models/reservation";
import type { NewReservation, Slot } from "../models/reservation";

interface ReservationFormProps {
  roomId: number;
  onAdd: (reservation: NewReservation) => boolean;
}

const ReservationForm = ({ roomId, onAdd }: ReservationFormProps) => {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<Slot>(SLOTS[0]);
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim() === "" || date === "") {
      setError("Le nom et la date sont obligatoires.");
      return;
    }

    const accepted = onAdd({ roomId, name: name.trim(), date, slot });
    if (!accepted) {
      setError("Ce créneau est déjà réservé pour cette salle et cette date.");
      return;
    }

    setError("");
    setName("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Nom :
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <label>
        Date :
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </label>

      <label>
        Créneau :
        <select value={slot} onChange={(e) => setSlot(e.target.value as Slot)}>
          {SLOTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <button type="submit">Réserver</button>
      {error !== "" && <p>{error}</p>}
    </form>
  );
};

export default ReservationForm;