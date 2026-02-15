import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import DonateOrphan from "./pages/DonateOrphan";
import DonateDog from "./pages/DonateDog";
import PaymentSuccess from "./components/SuccessPayment";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/donate-orphan" element={<DonateOrphan />} />
        <Route path="/donate-dog" element={<DonateDog />} />
        <Route path='/success' element={<PaymentSuccess />} />  
      </Routes>
    </Router>
  );
}

export default App;
