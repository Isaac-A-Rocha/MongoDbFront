import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Produto } from "../Interface/baseInterface"; 
import API from "../API/api";

const DetalheProduto = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  
  
  const [product, setProduct] = useState<Produto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
     
        
      const { data } = await API.get(`/Produto/${id}`);
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error('Erro ao buscar produto:', error);
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      try {
        await API.delete(`/Produto/${id}`);
        navigate('/');
      } catch (error) {
        console.error('Erro ao deletar produto:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
       
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{product?.nome}</h1>
        <p className="text-gray-600 mb-4">{product?.descricao}</p>
        <div className="text-2xl font-bold text-blue-600 mb-6">
          R$ {product?.preco?.toFixed(2)}
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={() => navigate('/')}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Voltar para Lista
          </button>

          
          <button
            onClick={() => navigate(`/editar-produto/${id}`)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Editar Produto
          </button>

          <button
            onClick={handleDelete}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition-colors"
          >
            Excluir Produto
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetalheProduto;