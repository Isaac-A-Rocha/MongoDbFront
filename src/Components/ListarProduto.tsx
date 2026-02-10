import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import type { Produto } from '../Interface/baseInterface'; 
import API from '../API/api';

export const ListarProduto = () => {
    const navigate = useNavigate();
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [carregando, setCarregando] = useState(true);

    const buscarProdutos = async () => {
        try {
          const { data } = await API.get('/Produto'); 
          setProdutos(data);
          setCarregando(false);
        } catch (error) {
          console.error('Erro ao buscar produtos:', error);
          setCarregando(false);
        }
    };

    const deletarProduto = async (id: string) => {
        if (window.confirm('Tem certeza que deseja excluir este produto?')) {
            try {
                await API.delete(`/Produto/${id}`);
                buscarProdutos();
            } catch (error) {
                console.error('Erro ao deletar produto:', error);
            }
        }
    };

    useEffect(() => {
        buscarProdutos();
    }, []);
    
    if (carregando) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Nossos Produtos</h1>
                
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {produtos.map((p) => (
                    <div key={p.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                        <div className="p-6 flex-grow">
                            <h2 className="text-xl font-semibold text-gray-800 mb-2">{p.nome}</h2>
                            <p className="text-gray-600 mb-4 line-clamp-2">{p.descricao}</p>
                            <span className="text-2xl font-bold text-blue-600 block">R$ {p.preco.toFixed(2)}</span>
                        </div>
                        <div className="p-4 bg-gray-50 flex gap-2">
                            <button onClick={() => navigate(`/produto/${p.id}`)} className="flex-1 bg-blue-500 text-white py-2 rounded-md">Ver</button>
                            <button onClick={() => deletarProduto(p.id)} className="flex-1 bg-red-500 text-white py-2 rounded-md">Excluir</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};