import Home from "./pages/home/Home";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FormCategoria from "./components/categorias/FormCategoria";
import ListaCategoria from "./components/categorias/ListaCategoria";5
import EditarCategorias from "./pages/categorias/EditarCategorias";

function App() {
  return (
    <>
      <BrowserRouter>
      <Navbar />
      <div className="min-h-[80vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/categorias" element={<ListaCategoria />} />
          <Route path="/categorias/nova" element={<FormCategoria />} />
          <Route path="/categorias/editar/:id" element={<EditarCategorias />} />
        </Routes>
      </div>
      <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;