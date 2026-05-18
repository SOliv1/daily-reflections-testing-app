import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Testing from "./Testing";
import Today from "./pages/Today";
import Favourites from "./pages/Favourites";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Testing />} />
        <Route path="/testing" element={<Testing />} />
        <Route path="/today" element={<Today />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>
    </Router>
  );
}

export default App;
