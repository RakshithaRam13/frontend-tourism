import { useState } from "react";
import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import Contact from "./Contact";
import Gallery from "./Gallery";
function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      {page === "home" && <Home setPage={setPage} />}
      {page == "Gallery" && <Gallery setPage={setPage}/>}
      {page=="Contact" && <Contact setPage={setPage}/>}
      {page === "login" && <Login setPage={setPage} />}
      {page === "signup" && <Signup setPage={setPage} />}
      
    </>
    
  );
 
}

export default App;