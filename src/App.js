import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import Contact from "./Contact";
import Gallery from "./Gallery";
import Booknow from "./Booknow";
import './App.css';
import { Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <>
      <nav>
        <div class="logo">TravelGoo</div>
        <Link to="/home">Home</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/Booknow">Book Now</Link>
      </nav>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Booknow" element={<Booknow />} />
      </Routes>
    </>
  );
}

export default App;