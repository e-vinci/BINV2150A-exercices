import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import RoomPage from "./pages/RoomPage";
import ReservationsPage from "./pages/ReservationsPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useRooms } from "./hooks/useRooms";
import { useReservations } from "./hooks/useReservations";

const App = () => {
  const { rooms, getRoom } = useRooms();
  const { sortedReservations, addReservation, cancelReservation, getRoomReservations } =
    useReservations();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage rooms={rooms} />} />
        <Route
          path="rooms/:id"
          element={
            <RoomPage
              getRoom={getRoom}
              getRoomReservations={getRoomReservations}
              addReservation={addReservation}
            />
          }
        />
        <Route
          path="reservations"
          element={
            <ReservationsPage
              reservations={sortedReservations}
              getRoom={getRoom}
              onCancel={cancelReservation}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;