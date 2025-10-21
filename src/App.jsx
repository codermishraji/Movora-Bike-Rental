import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Nav from "./components/Navbar/Nav";
import Index from "./pages/Index";
import BikeDetails from "./pages/BikeDetails";
import Footer from "./components/footer/Footer";
import About from "./pages/About";
import Services from "./pages/Services";
import Bikes from "./pages/Bikes";
import Blog from "./pages/Blog";
import Teams from "./pages/Teams";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Router>
        <Nav />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/bike/:id" element={<BikeDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/Services" element={<Services />} />
          <Route path="/Bikes" element={<Bikes />} />
          <Route path="/Blog" element={<Blog />} />
          <Route path="/Teams" element={<Teams />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </>
  );
}

export default App;
