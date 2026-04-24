import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Home from "./Menus/Homepage/Home";
import About from "./Menus/Aboutpage/About";
import Service from "./Menus/Servicepage/Service";
import Cause from "./Menus/Causepage/Cause";
import Contact from "./Menus/Contactpage/Contact";
import { Routes,Route } from "react-router-dom";
function App() {
  return (
    <>
    <Header/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/service" element={<Service/>}/>
          <Route path="/cause" element={<Cause/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
    <Footer/>
    </>
  );
}

export default App;
