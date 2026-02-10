import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../API/api";
import type { Produto } from "../Interface/baseInterface"; 

export const EditarProduto = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState<Produto>({
        id: '',
        nome: '',
        descricao: '',
        preco: 0
    });
    const [loading, setLoading] = useState(true);

    const fetchProduct = async () => {
        try {
            const { data } = await API.get(`/Produto/${id}`);
            setFormData(data);
            setLoading(false);
        } catch (error) {
            console.error('Erro ao buscar produto:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) fetchProduct();
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await API.put(`/Produto/${id}`, formData);
            navigate(`/produto/${id}`); 
        } catch (error) {
            console.error('Erro ao atualizar produto:', error);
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
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Editar Produto</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700 mb-2">Nome</label>
                        <input
                            type="text"
                            value={formData.nome}
                            onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-2">Descrição</label>
                        <textarea
                            value={formData.descricao}
                            onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            rows={4}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 mb-2">Preço (R$)</label>
                        <input
                            type="number"
                            value={formData.preco}
                            onChange={(e) => setFormData({ ...formData, preco: Number(e.target.value) })}
                            className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            required
                        />
                    </div>
                    <div className="flex space-x-4 pt-4">
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors">
                            Salvar Alterações
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md transition-colors"
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};