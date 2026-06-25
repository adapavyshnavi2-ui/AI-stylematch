import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Salons from "./pages/Salons";
import AIAdvisorPage from "./pages/AIAdvisor";
import Booking from "./pages/Booking";
import Reviews from "./pages/Reviews";
import SalonDetails from "./pages/SalonDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/salons" element={<Salons />} />
        <Route path="/advisor" element={<AIAdvisorPage />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/salon-details" element={<SalonDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;