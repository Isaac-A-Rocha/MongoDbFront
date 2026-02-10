import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./Components/Navbar" 

import DetalheProduto from "./Components/DetalheProduto"
import { CriarProduto } from "./Components/CriarProduto"
import { EditarProduto } from "./Components/EditarProduto"
import { ListarProduto } from './Components/ListarProduto';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<ListarProduto />} />
          <Route path="/produto/:id" element={<DetalheProduto />} />
          <Route path="/criar-produto" element={<CriarProduto />} />
          <Route path="/editar-produto/:id" element={<EditarProduto />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;