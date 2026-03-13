import { BrowserRouter, Routes, Route } from "react-router-dom";
import InicioRB from "./InicioRB";
import CardRB from "./CardRB";
import Inicio from "./Inicio";
import MenuVertical from "./MenuVertical";

function App() {

  return (

    <BrowserRouter>

      <div style={{ display: "flex" }}>

        <MenuVertical />

        <div className="container mt-4">

          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/iniciorb" element={<InicioRB />} />
            <Route path="/cardrb" element={<CardRB />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;