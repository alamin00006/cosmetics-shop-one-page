import { Route, Routes } from "react-router-dom";

import ThankYou from "./Pages/HomePage/ThankYou/ThankYou";
import HomePage from "./Pages/HomePage/HomePage";
import Navber from "./components/Home/Navber";
import Footer from "./components/Home/Footer";

function App() {
  return (
    <div>
      <Navber />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/thank-you" element={<ThankYou />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
