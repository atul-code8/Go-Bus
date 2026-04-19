import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import RoutesPage from "./pages/RoutesPage";
import SchedulePage from "./pages/SchedulePage";
import PassesPage from "./pages/PassesPage";
import BookingPage from "./pages/BookingPage";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AboutPage from "./pages/AboutPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="routes" element={<RoutesPage />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="passes" element={<PassesPage />} />
          <Route path="booking" element={<BookingPage />} />
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="admin" element={<AdminDashboard />} />
          <Route path="about" element={<AboutPage />} />
          <Route
            path="*"
            element={
              <div className="pt-32 text-center text-2xl">Page Not Found</div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
