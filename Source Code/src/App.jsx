import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardPeserta from "./pages/DashboardPeserta";
import ExploreEvents from "./pages/ExploreEvents";
import DetailEventPeserta from "./pages/DetailEventPeserta";
import RegisterEventPeserta from "./pages/RegisterEventPeserta";
import MyEvents from "./pages/MyEvents";
import DashboardAdmin from "./pages/DashboardAdmin";
import ManageEvents from "./pages/ManageEvents";
import DetailEventAdmin from "./pages/DetailEventAdmin";
import CreateEvent from "./pages/CreateEvent";
import EditEvent from "./pages/EditEvent";
import ParticipantData from "./pages/ParticipantData";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard-peserta" element={<DashboardPeserta />} />
      <Route path="/explore-events" element={<ExploreEvents />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/detail-event-peserta/:id" element={<DetailEventPeserta />}/>
      <Route path="/register-event-peserta/:id" element={<RegisterEventPeserta />}/>
      <Route path="/my-events" element={<MyEvents />} />
      <Route path="/dashboard-admin" element={<DashboardAdmin />} />
      <Route path="/manage-events" element={<ManageEvents />} />
      <Route path="/detail-event-admin/:id" element={<DetailEventAdmin />} />
      <Route path="/create-event" element={<CreateEvent />} />
      <Route path="/edit-event/:id" element={<EditEvent />} />
      <Route path="/participant-data" element={<ParticipantData />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;