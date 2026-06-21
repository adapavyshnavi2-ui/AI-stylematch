import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Salons from "./pages/Salons";
import AIAdvisorPage from "./pages/AIAdvisor";
import Booking from "./pages/Booking";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/salons" element={<Salons />} />
        <Route path="/advisor" element={<AIAdvisorPage />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;