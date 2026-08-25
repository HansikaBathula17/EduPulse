import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CampaignDetails from "./pages/CampaignDetails";
import MyDonations from "./pages/MyDonations";
import Notifications from "./pages/Notifications";
import CreatorDashboard from "./pages/CreatorDashboard";
import CreateCampaign from "./pages/CreateCampaign";
import DonorDashboard from "./pages/DonorDashboard";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/campaign/:id"
          element={<CampaignDetails />}
        />

        <Route
  path="/my-donations"
  element={<MyDonations />}
/>

      <Route
  path="/notifications"
  element={<Notifications />}
/>
    <Route
  path="/creator-dashboard"
  element={<CreatorDashboard />}
/>
    <Route
  path="/create-campaign"
  element={<CreateCampaign />}
/>
    
      <Route
  path="/donor-dashboard"
  element={<DonorDashboard />}
/>

     <Route
  path="/profile"
  element={<Profile />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;