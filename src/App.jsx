
import{BrowserRouter,Route,Routes} from"react-router-dom";

import Home from "./components/Home";
import Jobs from "./components/Jobs";
import Login from "./components/Login";
import Register from "./components/Register";
import Contact from "./components/Contact";
import Logout from "./components/Logout";
import Navbar from "./components/Navbar";


function App() {
  

  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/jobs" element={<Jobs/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/logout" element={<Logout/>}/>
      </Routes>

      
      </BrowserRouter>
      
    
  )
}

export default App;
