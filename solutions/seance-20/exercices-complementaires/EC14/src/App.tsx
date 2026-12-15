import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import HomePageDetail from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import RoomDetailPage from "./pages/RoomDetailPage";
import ReservationPage from "./pages/ReservationPage";
import { useReservation } from "./hooks/useReservations";

const App = () => {
  const {reservations,addReservation,removeReservation,isSlotTaken} = useReservation();
  const theme = createTheme({
    palette : {primary: { main : "#f57c00"},}
  })
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
          <Route index element={<HomePageDetail />} />
          <Route path="/rooms/:id" element={<RoomDetailPage addReservation={addReservation} valid={isSlotTaken} reservations={reservations}/>} />
          <Route path="/reservations" element={<ReservationPage reservations={reservations} deleteReservation={removeReservation} />} />
          <Route path="*" element={<NotFoundPage/>} />
          </Route>
        </Routes>
        </BrowserRouter>
      </CssBaseline>
    </ThemeProvider>
  )
};
export default App;