import { BrowserRouter, Routes, Route } from "react-router-dom";
import SubirFotos from "./pages/SubirFotos";

export default function App() {
  return (
    <BrowserRouter basename="/invitiacioneses_foto">
      <Routes>
        <Route path="/subir/:eventoId" element={<SubirFotos />} />
      </Routes>
    </BrowserRouter>
  );
}